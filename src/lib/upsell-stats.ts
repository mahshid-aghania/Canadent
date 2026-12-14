import "server-only";
import Stripe from "stripe";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

export type CampaignStats = {
  displayed: number;
  accepted: number;
  declined: number;
  removed: number;
  purchased: number;
  /** Add-on course revenue, tax-exclusive, in cents. */
  addonRevenueCents: number;
  /** Bundle discounts awarded, tax-exclusive, in cents. */
  discountCents: number;
  /** Total charged on bundle orders, incl. HST, in cents. */
  orderTotalCents: number;
};

export type StatsResult = {
  byCampaign: Record<string, CampaignStats>;
  /** supabase = full funnel; stripe = purchases only (no datastore yet). */
  source: "supabase" | "stripe" | "none";
  error: string | null;
};

const empty = (): CampaignStats => ({
  displayed: 0,
  accepted: 0,
  declined: 0,
  removed: 0,
  purchased: 0,
  addonRevenueCents: 0,
  discountCents: 0,
  orderTotalCents: 0,
});

type EventRow = {
  campaign_id: string;
  event: "displayed" | "accepted" | "declined" | "removed" | "purchased";
  addon_revenue_cents: number | null;
  discount_cents: number | null;
  order_total_cents: number | null;
};

export async function loadUpsellStats(): Promise<StatsResult> {
  const byCampaign: Record<string, CampaignStats> = {};
  const get = (id: string) => (byCampaign[id] ??= empty());

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("upsell_events")
      .select("campaign_id, event, addon_revenue_cents, discount_cents, order_total_cents")
      .limit(50000);
    if (!error) {
      for (const r of (data ?? []) as EventRow[]) {
        const s = get(r.campaign_id);
        s[r.event] += 1;
        if (r.event === "purchased") {
          s.addonRevenueCents += r.addon_revenue_cents ?? 0;
          s.discountCents += r.discount_cents ?? 0;
          s.orderTotalCents += r.order_total_cents ?? 0;
        }
      }
      return { byCampaign, source: "supabase", error: null };
    }
    // Table missing (migration not applied yet): fall through to Stripe.
    console.error("[upsell-stats] Supabase read failed:", error.message);
  }

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return { byCampaign, source: "none", error: null };
  try {
    const stripe = new Stripe(key);
    const since = Math.floor(Date.now() / 1000) - 365 * 24 * 3600;
    let n = 0;
    for await (const s of stripe.checkout.sessions.list({ limit: 100, created: { gte: since } })) {
      if (++n > 2000) break;
      const md = s.metadata ?? {};
      if (!md.upsell_campaign || s.payment_status !== "paid") continue;
      const st = get(md.upsell_campaign);
      st.purchased += 1;
      st.addonRevenueCents += Math.round(Number(md.addon_line_cad ?? 0) * 100);
      st.discountCents += Math.round(Number(md.bundle_discount_cad ?? 0) * 100);
      st.orderTotalCents += s.amount_total ?? 0;
    }
    return { byCampaign, source: "stripe", error: null };
  } catch (e) {
    return { byCampaign, source: "none", error: e instanceof Error ? e.message : "Stripe read failed" };
  }
}

export function statsFor(r: StatsResult, id: string): CampaignStats {
  return r.byCampaign[id] ?? empty();
}
