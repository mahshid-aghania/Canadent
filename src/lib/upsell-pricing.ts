// ── Checkout upsell bundle pricing (pure, no secrets) ───────────────────────
// Used by the server to price an offer and build the Stripe line items, and by
// the client only to DISPLAY a quote the server already computed. All amounts
// are CAD, tax-exclusive unless named *Tax / total.
//
// Stripe applies the HST tax rate per line item and rounds each line to the
// cent, so the quote does the same: the shown total always equals the charge.

import { TAX_PERCENTAGE } from "@/lib/tax";

export type BundleDiscount = { type: "percent" | "fixed"; value: number };

export type BundleQuote = {
  /** Trigger course fee at its current price (early-bird included). */
  triggerPrice: number;
  /** Promo-code discount on the trigger course (only when stacking is allowed). */
  couponDiscount: number;
  /** Recommended course fee at its current price. */
  addonPrice: number;
  /** triggerPrice − couponDiscount + addonPrice. */
  combinedSubtotal: number;
  /** Bundle discount over BOTH courses. */
  bundleDiscount: number;
  /** combinedSubtotal − bundleDiscount. */
  newSubtotal: number;
  tax: number;
  total: number;
  /** What the customer would pay for the trigger course alone (incl. tax). */
  originalTotal: number;
  /** Per-line amounts sent to Stripe; they sum to newSubtotal exactly. */
  lines: { trigger: number; addon: number };
  /** Discount percentage actually applied (for labels), rounded. */
  effectivePercent: number;
};

const round2 = (n: number) => Math.round(n * 100) / 100;
const lineTax = (amount: number) => Math.round(Math.round(amount * 100) * TAX_PERCENTAGE / 100) / 100;

export function quoteBundle(input: {
  triggerPrice: number;
  couponDiscount?: number;
  addonPrice: number;
  discount: BundleDiscount;
}): BundleQuote {
  const couponDiscount = round2(Math.max(0, input.couponDiscount ?? 0));
  const triggerNet = round2(Math.max(0, input.triggerPrice - couponDiscount));
  const combined = round2(triggerNet + input.addonPrice);

  let bundleDiscount =
    input.discount.type === "percent"
      ? round2((combined * Math.min(Math.max(input.discount.value, 0), 90)) / 100)
      : round2(Math.max(input.discount.value, 0));
  // Never discount below $1 per course (Stripe minimum charge, sane floor).
  bundleDiscount = Math.min(bundleDiscount, round2(combined - 2));

  const newSubtotal = round2(combined - bundleDiscount);
  // Spread the discount across both lines in proportion to their price.
  const triggerShare = combined > 0 ? triggerNet / combined : 0.5;
  const triggerLine = Math.max(1, round2(triggerNet - bundleDiscount * triggerShare));
  const addonLine = round2(newSubtotal - triggerLine);

  const tax = round2(lineTax(triggerLine) + lineTax(addonLine));
  return {
    triggerPrice: round2(input.triggerPrice),
    couponDiscount,
    addonPrice: round2(input.addonPrice),
    combinedSubtotal: combined,
    bundleDiscount,
    newSubtotal,
    tax,
    total: round2(newSubtotal + tax),
    originalTotal: round2(triggerNet + lineTax(triggerNet)),
    lines: { trigger: triggerLine, addon: addonLine },
    effectivePercent: combined > 0 ? Math.round((bundleDiscount / combined) * 100) : 0,
  };
}

export function formatCAD(n: number): string {
  return n.toLocaleString("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
