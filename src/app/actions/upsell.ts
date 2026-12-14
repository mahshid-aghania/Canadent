"use server";
import Stripe from "stripe";
import { redirect } from "next/navigation";
import { getHstTaxRateId } from "@/lib/stripe-tax";
import { TAX_LABEL, TAX_PERCENTAGE } from "@/lib/tax";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { resolveOffer, toClientOffer, type UpsellOffer } from "@/lib/upsell";

const EVENTS = ["displayed", "accepted", "declined", "removed"] as const;
type ClientEvent = (typeof EVENTS)[number];

/**
 * The offer for this checkout, or null when none applies (no live campaign,
 * course unavailable, promo code not combinable…). Never throws: the caller
 * simply continues to the normal payment when this returns null.
 */
export async function getUpsellOffer(
  triggerSlug: string,
  triggerOption: string | null,
  couponCode: string | null
): Promise<UpsellOffer | null> {
  try {
    const res = await resolveOffer({ triggerSlug, triggerOption, couponCode });
    if (!res.ok) return null;
    return toClientOffer(res.offer);
  } catch (err) {
    console.error("[upsell] offer lookup failed", err);
    return null;
  }
}

/** Funnel event from the modal. Anonymous: campaign, slugs, attempt id only. */
export async function recordUpsellEvent(
  campaignId: string,
  event: ClientEvent,
  attemptId: string,
  triggerSlug: string,
  recommendedSlug: string
): Promise<void> {
  if (!EVENTS.includes(event)) return;
  const supabase = getSupabaseAdmin();
  if (!supabase) return;
  const { error } = await supabase.from("upsell_events").insert({
    campaign_id: String(campaignId).slice(0, 100),
    event,
    attempt_id: String(attemptId).slice(0, 64),
    trigger_slug: String(triggerSlug).slice(0, 200),
    recommended_slug: String(recommendedSlug).slice(0, 200),
  });
  if (error) console.error("[upsell] event insert failed:", error.message);
}

function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  return key ? new Stripe(key) : null;
}

/**
 * Stripe Checkout for the two-course bundle. Eligibility and every amount are
 * recomputed here from the server-side campaign and course data; nothing the
 * browser sends is trusted except which option and code the customer chose.
 */
export async function createBundleCheckout(
  triggerSlug: string,
  triggerOption: string | null,
  campaignId: string,
  attemptId: string,
  utm?: Record<string, string>,
  couponCode?: string | null
): Promise<{ error: string; expired?: boolean } | never> {
  const res = await resolveOffer({ triggerSlug, triggerOption, couponCode: couponCode ?? null, campaignId });
  if (!res.ok) {
    return {
      expired: true,
      error:
        res.reason === "expired"
          ? "This bundle offer has just ended. You can continue with your original registration."
          : "This bundle offer is no longer available. You can continue with your original registration.",
    };
  }
  const { campaign, trigger, recommended, quote } = res.offer;

  const stripe = getStripe();
  if (!stripe) {
    console.error("[upsell] STRIPE_SECRET_KEY is not set");
    return { error: "Online payment is temporarily unavailable. Please call 1.437.370.0122 to register." };
  }

  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3001");

  const utmMetadata: Record<string, string> = {};
  for (const [key, value] of Object.entries(utm ?? {})) {
    if (/^utm_[a-z]+$/.test(key) && typeof value === "string") utmMetadata[key] = value.slice(0, 200);
  }
  const utmQuery = new URLSearchParams(utmMetadata).toString();

  const bundleTitle = `${trigger.title} + ${recommended.title}`;
  const fmt = (n: number) => n.toFixed(2);
  const lineName = (title: string, option: string | null) => (option ? `${title} — ${option}` : title);

  let checkoutUrl: string;
  try {
    const taxRateId = await getHstTaxRateId(stripe);
    const session = await stripe.checkout.sessions.create(
      {
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "cad",
              product_data: {
                name: lineName(trigger.title, res.offer.triggerOption),
                description: `CanaDent continuing education · bundle price (plus ${TAX_PERCENTAGE}% ${TAX_LABEL})`,
              },
              unit_amount: Math.round(quote.lines.trigger * 100),
            },
            quantity: 1,
            tax_rates: [taxRateId],
          },
          {
            price_data: {
              currency: "cad",
              product_data: {
                name: lineName(recommended.title, res.offer.recommendedOption),
                description: `Added at checkout · bundle savings $${fmt(quote.bundleDiscount)} CAD across both courses`,
              },
              unit_amount: Math.round(quote.lines.addon * 100),
            },
            quantity: 1,
            tax_rates: [taxRateId],
          },
        ],
        mode: "payment",
        billing_address_collection: "auto",
        phone_number_collection: { enabled: true },
        metadata: {
          slug: trigger.slug,
          title: bundleTitle,
          ...(res.offer.triggerOption ? { attendance: res.offer.triggerOption } : {}),
          upsell_campaign: campaign.id,
          upsell_attempt: attemptId.slice(0, 64),
          upsell_slug: recommended.slug,
          upsell_title: recommended.title,
          ...(res.offer.recommendedOption ? { upsell_attendance: res.offer.recommendedOption } : {}),
          trigger_title: trigger.title,
          trigger_price_cad: fmt(quote.triggerPrice),
          addon_price_cad: fmt(quote.addonPrice),
          combined_subtotal_cad: fmt(quote.combinedSubtotal),
          bundle_discount_cad: fmt(quote.bundleDiscount),
          trigger_line_cad: fmt(quote.lines.trigger),
          addon_line_cad: fmt(quote.lines.addon),
          ...(res.offer.couponCode && quote.couponDiscount > 0
            ? { coupon_code: res.offer.couponCode.toUpperCase(), coupon_discount_cad: fmt(quote.couponDiscount) }
            : {}),
          ...utmMetadata,
        },
        payment_intent_data: {
          description: `${bundleTitle} — bundle (−$${fmt(quote.bundleDiscount)})`,
          metadata: { slug: trigger.slug, upsell_slug: recommended.slug, upsell_campaign: campaign.id },
        },
        success_url: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${baseUrl}/courses/${trigger.slug}?cancelled=true${
          res.offer.triggerOption ? `&attendance=${encodeURIComponent(res.offer.triggerOption)}` : ""
        }${utmQuery ? `&${utmQuery}` : ""}`,
      },
      // A double click (or a retried request) returns the same session instead of a second one.
      { idempotencyKey: `upsell-${campaign.id}-${attemptId}-${Math.round(quote.total * 100)}`.slice(0, 255) }
    );
    checkoutUrl = session.url!;
  } catch (err: unknown) {
    console.error("[upsell] checkout failed", err);
    return { error: "We couldn't start the secure payment. Please try again, or call 1.437.370.0122." };
  }

  redirect(checkoutUrl);
}
