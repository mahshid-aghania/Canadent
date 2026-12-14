import type { Course } from "@/lib/courses";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Email block for a checkout-upsell order: the added course's details and the
 * bundle price breakdown with the savings. Amounts are the tax-exclusive CAD
 * strings stored on the Stripe session metadata at checkout.
 */
export function buildBundleBlock(input: {
  addon: Course | undefined;
  addonTitle: string;
  addonAttendance: string | null;
  triggerTitle: string;
  triggerPriceCad: string;
  addonPriceCad: string;
  combinedSubtotalCad: string;
  bundleDiscountCad: string;
  couponDiscountCad: string | null;
  amountSubtotal: number;
  amountTax: number;
  amountTotal: number;
}): string {
  const label = "padding:8px 0;border-bottom:1px solid #e3efe6;color:#555;font-size:14px;";
  const value = "padding:8px 0;border-bottom:1px solid #e3efe6;font-weight:600;color:#0f2150;font-size:14px;text-align:right;";
  const c = input.addon;
  const isOnline = (input.addonAttendance ?? c?.format ?? "").toLowerCase().includes("online");
  const money = (cents: number) => `$${(cents / 100).toFixed(2)}`;

  const courseRows = c
    ? `
      ${input.addonAttendance ? `<tr><td style="${label}">${isOnline ? "💻" : "🏛️"} Attendance</td><td style="${value}">${esc(input.addonAttendance)}</td></tr>` : ""}
      <tr><td style="${label}">📅 Date</td><td style="${value}">${esc(c.date)}</td></tr>
      ${c.time ? `<tr><td style="${label}">🕘 Time</td><td style="${value}">${esc(c.time)} ET (Toronto)</td></tr>` : ""}
      <tr><td style="${label}">📍 Format</td><td style="${value}">${esc(isOnline ? "Online — joining link emailed before the session" : c.location)}</td></tr>
      <tr><td style="${label}">👨‍⚕️ Instructor</td><td style="${value}">${esc(c.instructor)}</td></tr>
      ${c.ceCredits ? `<tr><td style="${label}">🎓 CE Credits</td><td style="${value}">${esc(c.ceCredits)}</td></tr>` : ""}`
    : "";

  return `
    <div style="background:#f3faf5;border-radius:12px;padding:24px;border-left:4px solid #15803d;margin-bottom:28px;">
      <div style="font-size:13px;font-weight:700;color:#15803d;text-transform:uppercase;letter-spacing:1.5px;margin-bottom:6px;">Also registered: ${esc(input.addonTitle)}</div>
      <div style="font-size:13px;color:#555;margin-bottom:12px;">Added at checkout with exclusive bundle savings.</div>
      <table width="100%" cellpadding="0" cellspacing="0">
        ${courseRows}
      </table>
      <div style="font-size:13px;font-weight:700;color:#15803d;text-transform:uppercase;letter-spacing:1.5px;margin:20px 0 8px;">Bundle Summary</div>
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="${label}">${esc(input.triggerTitle)}</td><td style="${value}">$${input.triggerPriceCad}</td></tr>
        ${input.couponDiscountCad ? `<tr><td style="${label}">Promo code</td><td style="${value}color:#15803d;">−$${input.couponDiscountCad}</td></tr>` : ""}
        <tr><td style="${label}">${esc(input.addonTitle)}</td><td style="${value}">$${input.addonPriceCad}</td></tr>
        <tr><td style="${label}">Combined subtotal</td><td style="${value}"><s style="color:#999;font-weight:400;">$${input.combinedSubtotalCad}</s></td></tr>
        <tr><td style="${label}color:#15803d;">Exclusive bundle discount</td><td style="${value}color:#15803d;">−$${input.bundleDiscountCad}</td></tr>
        <tr><td style="${label}">New subtotal</td><td style="${value}">${money(input.amountSubtotal)}</td></tr>
        <tr><td style="${label}">HST (13%)</td><td style="${value}">${money(input.amountTax)}</td></tr>
        <tr><td style="padding:8px 0;color:#0f2150;font-size:14px;font-weight:700;">Total paid</td><td style="padding:8px 0;font-weight:700;color:#0f2150;font-size:14px;text-align:right;">${money(input.amountTotal)} CAD</td></tr>
      </table>
      <div style="margin-top:14px;background:#e3f5e9;border-radius:8px;padding:10px 12px;font-size:14px;font-weight:600;color:#15803d;">You saved $${input.bundleDiscountCad} CAD with this bundle.</div>
    </div>`;
}
