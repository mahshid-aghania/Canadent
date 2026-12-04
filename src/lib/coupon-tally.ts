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

export type CouponTally = {
  byCode: Record<string, number>;
  withoutCode: number;
  total: number;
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
  for await (const s of stripe.checkout.sessions.list({
    status: "complete",
    created: { gte: SCAN_FROM },
    limit: 100,
  })) {
    if (s.metadata?.slug !== slug || s.payment_status !== "paid") continue;
    total++;
    const code = s.metadata?.coupon_code;
    if (!code) withoutCode++;
    else byCode[code] = (byCode[code] ?? 0) + 1;
  }
  return { byCode, withoutCode, total };
}

export function buildCouponTallyEmail(args: {
  title: string;
  attendeeName: string | null | undefined;
  attendeeEmail: string;
  usedCode: string | null;
  tally: CouponTally | null;
}): string {
  const { title, attendeeName, attendeeEmail, usedCode, tally } = args;
  const cell = "padding:8px 12px;border:1px solid #e2e8f0;font-size:14px;";
  const rows = tally
    ? Object.entries(tally.byCode)
        .map(
          ([code, n]) =>
            `<tr><td style="${cell}font-weight:600;">${code}</td><td style="${cell}">${n}</td></tr>`
        )
        .join("") +
      `<tr><td style="${cell}">No code</td><td style="${cell}">${tally.withoutCode}</td></tr>` +
      `<tr><td style="${cell}font-weight:700;">Total paid registrations</td><td style="${cell}font-weight:700;">${tally.total}</td></tr>`
    : `<tr><td style="${cell}" colspan="2">Totals could not be loaded from Stripe right now.</td></tr>`;
  return `<div style="font-family:Arial,sans-serif;color:#1a1a2e;max-width:560px">
  <h2 style="color:#0f2150;margin:0 0 8px">New registration — ${title}</h2>
  <p style="margin:0 0 4px"><strong>Attendee:</strong> ${attendeeName ?? "—"} (${attendeeEmail})</p>
  <p style="margin:0 0 16px"><strong>Discount code used:</strong> ${usedCode ?? "None"}</p>
  <h3 style="color:#0f2150;margin:0 0 8px">Registrations by discount code (so far)</h3>
  <table style="border-collapse:collapse">${rows}</table>
  <p style="color:#888;font-size:12px;margin-top:16px">Internal CanaDent notice — not sent to the attendee. Counts come from paid Stripe checkouts.</p>
</div>`;
}
