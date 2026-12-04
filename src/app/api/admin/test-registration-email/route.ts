import { NextRequest, NextResponse } from "next/server";
import { createHash, timingSafeEqual } from "crypto";
import Stripe from "stripe";
import { Resend } from "resend";
import { getCourse } from "@/lib/courses";
import { buildConfirmationEmail } from "@/lib/confirmation-email";
import { buildCouponSummaryBlock, EXTRA_NOTIFY, tallyCouponUses, trackedCodesFor } from "@/lib/coupon-tally";

export const dynamic = "force-dynamic";

// SHA-256 of the test token (the token itself is kept off the repo).
const TOKEN_SHA256 = "02602bb04457a166b15b8d05b0732924736f91533e78f63879ca1f166256667d";
const TEAM = ["ar.movasagh@confidentist.ca", "mahshid.aghania@gmail.com", "admin@canadent.net"];
const SLUG = "where-should-canadian-dentists-invest-2027";

/**
 * Sends a TEST copy of the team registration email (same template as real
 * registrations, through Resend from noreply@canadent.net) to the fixed team
 * list only. Totals are read live from Stripe; the attendee is sample data.
 */
export async function POST(request: NextRequest) {
  const token = request.headers.get("x-test-token") ?? "";
  const got = createHash("sha256").update(token).digest();
  if (!timingSafeEqual(got, Buffer.from(TOKEN_SHA256, "hex"))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const course = getCourse(SLUG);
  if (!course) return NextResponse.json({ error: "Course not found" }, { status: 404 });

  const codes = trackedCodesFor(SLUG, "CANA50");
  let tally = null;
  let tallyError: string | null = null;
  try {
    tally = await tallyCouponUses(new Stripe(process.env.STRIPE_SECRET_KEY!), SLUG, codes);
  } catch (e) {
    tallyError = e instanceof Error ? e.message : String(e);
  }

  const resend = new Resend(process.env.RESEND_API_KEY!);
  const { data, error } = await resend.emails.send({
    from: "CanaDent Education <noreply@canadent.net>",
    to: [...TEAM, ...(EXTRA_NOTIFY[SLUG] ?? [])],
    subject: `[TEST] Registration Confirmed — ${course.title} · Code CANA50`,
    html: buildConfirmationEmail("Test Attendee", course.title, 5537, course, 4900, 637, {
      attendance: "In-Person Attendance",
      phone: "+14370000000",
      regNumber: "TEST00000000",
      couponCode: "CANA50",
      couponDiscountCad: "50.00",
      staffSummaryHtml:
        `<div style="background:#fff8e1;border:1px solid #f0c36d;border-radius:12px;padding:14px 18px;margin-bottom:20px;font-size:13px;color:#7a5b00;"><strong>TEST EMAIL.</strong> The attendee above is sample data. The Discount Code Summary below shows the real numbers from Stripe right now.</div>` +
        buildCouponSummaryBlock({ usedCode: "CANA50", tally }),
    }),
  });
  if (error) return NextResponse.json({ error }, { status: 502 });
  return NextResponse.json({ sent: data?.id, tallyLoaded: Boolean(tally), tallyError, total: tally?.total ?? null });
}
