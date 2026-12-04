import type Stripe from "stripe";
import { COUPONS } from "@/lib/coupons";

// Only sessions from this date on are scanned. The course-specific codes were
// introduced in December 2026, so older sessions can't carry them.
const SCAN_FROM = Math.floor(Date.UTC(2026, 11, 1) / 1000);

/** Codes restricted to this course (e.g. CANACLONY / CANA50), plus any extra. */
export function trackedCodesFor(slug: string, extra?: string | null): string[] {
  const codes = Object.entries(COUPONS)
    .filter(([, c]) => c.courses?.includes(slug))
    .map(([code]) => code);
  if (extra && !codes.includes(extra)) codes.push(extra);
  return codes;
}

export type CouponBuyer = { name: string | null; email: string | null; code: string | null; date: string };

export type CouponTally = {
  byCode: Record<string, number>;
  withoutCode: number;
  total: number;
  /** Every paid registration for the course, newest first. */
  buyers: CouponBuyer[];
};

/** Extra people notified (staff tally email) for specific courses. */
export const EXTRA_NOTIFY: Record<string, string[]> = {
  "where-should-canadian-dentists-invest-2027": ["hesam34830@gmail.com"],
};

/**
 * Count paid registrations for one course, grouped by the discount code they
 * used. Reads completed Checkout Sessions (metadata.slug / metadata.coupon_code
 * are set at checkout), so it needs no database.
 */
export async function tallyCouponUses(
  stripe: Stripe,
  slug: string,
  codes: string[]
): Promise<CouponTally> {
  const byCode: Record<string, number> = Object.fromEntries(codes.map((c) => [c, 0]));
  let withoutCode = 0;
  let total = 0;
  const buyers: CouponBuyer[] = [];
  for await (const s of stripe.checkout.sessions.list({
    status: "complete",
    created: { gte: SCAN_FROM },
    limit: 100,
  })) {
    if (s.metadata?.slug !== slug || s.payment_status !== "paid") continue;
    total++;
    const code = s.metadata?.coupon_code;
    buyers.push({
      name: s.customer_details?.name ?? null,
      email: s.customer_details?.email ?? null,
      code: code ?? null,
      date: new Date(s.created * 1000).toLocaleDateString("en-CA", { timeZone: "America/Toronto" }),
    });
    if (!code) withoutCode++;
    else byCode[code] = (byCode[code] ?? 0) + 1;
  }
  return { byCode, withoutCode, total, buyers };
}

function esc(v: string): string {
  return v.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
}

/**
 * Staff-only block inserted into the standard registration email (same
 * CanaDent template) for the team copy: the code used, totals per code, and
 * every paid registration with its code.
 */
export function buildCouponSummaryBlock(args: {
  usedCode: string | null;
  tally: CouponTally | null;
}): string {
  const { usedCode, tally } = args;
  const rowLabel = "padding:10px 0;border-bottom:1px solid #f0ebe0;color:#555;font-size:14px;";
  const rowValue = "padding:10px 0;border-bottom:1px solid #f0ebe0;font-weight:600;color:#0f2150;font-size:14px;";
  const th = "padding:8px 6px;border-bottom:2px solid #c9a84c;color:#0f2150;font-size:12px;text-align:left;text-transform:uppercase;letter-spacing:1px;";
  const td = "padding:8px 6px;border-bottom:1px solid #f0ebe0;color:#1a1a2e;font-size:13px;";

  const totals = tally
    ? Object.entries(tally.byCode)
        .map(([code, n]) => `<tr><td style="${rowLabel}">🏷️ Registered with ${esc(code)}</td><td style="${rowValue}">${n}</td></tr>`)
        .join("") +
      `<tr><td style="${rowLabel}">Registered without a code</td><td style="${rowValue}">${tally.withoutCode}</td></tr>` +
      `<tr><td style="padding:10px 0;color:#555;font-size:14px;">👥 Total paid registrations</td><td style="padding:10px 0;font-weight:700;color:#0f2150;font-size:14px;">${tally.total}</td></tr>`
    : `<tr><td style="${rowLabel}" colspan="2">Totals could not be loaded from Stripe right now.</td></tr>`;

  const list =
    tally && tally.buyers.length > 0
      ? `<div style="font-size:13px;font-weight:700;color:#c9a84c;text-transform:uppercase;letter-spacing:1.5px;margin:22px 0 10px;">All Registrations</div>
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr><th style="${th}">Name</th><th style="${th}">Email</th><th style="${th}">Code</th><th style="${th}">Date</th></tr>
                ${tally.buyers
                  .map(
                    (b) =>
                      `<tr><td style="${td}">${esc(b.name ?? "—")}</td><td style="${td}">${esc(b.email ?? "—")}</td><td style="${td}${b.code ? "font-weight:700;color:#0f2150;" : "color:#888;"}">${esc(b.code ?? "No code")}</td><td style="${td}white-space:nowrap;">${b.date}</td></tr>`
                  )
                  .join("")}
              </table>`
      : "";

  return `
            <!-- Discount code summary (CanaDent team copy only) -->
            <div style="background:#f9f7f2;border-radius:12px;padding:24px;border-left:4px solid #0f2150;margin-bottom:28px;">
              <div style="font-size:13px;font-weight:700;color:#0f2150;text-transform:uppercase;letter-spacing:1.5px;margin-bottom:4px;">Discount Code Summary</div>
              <div style="font-size:12px;color:#888;margin-bottom:14px;">CanaDent team copy — not shown to the attendee</div>
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr><td style="${rowLabel}">Code used on this registration</td><td style="${rowValue}">${esc(usedCode ?? "None")}</td></tr>
                ${totals}
              </table>
              ${list}
            </div>`;
}
