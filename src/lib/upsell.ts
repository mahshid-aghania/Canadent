import "server-only";
import { getCourse, type Course } from "@/lib/courses";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isUpcoming } from "@/lib/course-status";
import { applyCoupon } from "@/lib/coupons";
import { quoteBundle, type BundleQuote } from "@/lib/upsell-pricing";

// ── Checkout upsell campaigns ───────────────────────────────────────────────
// A campaign recommends one course when another (the trigger) is being bought,
// and discounts the pair. Campaigns live in Supabase (`upsell_campaigns`,
// edited at /admin/upsells). DEFAULT_CAMPAIGNS is the fallback used until that
// table exists, and the starting values the admin form shows.
//
// Every price is read from courses.ts at request time — never stored here.

export type UpsellCampaign = {
  id: string;
  name: string;
  enabled: boolean;
  triggerSlug: string;
  recommendedSlug: string;
  /** Attendance option of the recommended course; null = its first option. */
  recommendedOption: string | null;
  discountType: "percent" | "fixed";
  discountValue: number;
  /** When true, a promo code on the trigger course still applies, then the bundle discount. */
  allowPromoCodes: boolean;
  startsAt: string | null;
  endsAt: string | null;
  badge: string;
  headline: string;
  message: string;
  recommendationLabel: string;
  savingsHeadline: string;
  benefits: string[];
  confirmationTitle: string;
  confirmationSubtitle: string;
};

export const DEFAULT_CAMPAIGNS: UpsellCampaign[] = [
  {
    id: "invest-2027-mindful-leader",
    name: "Invest 2027 → The Mindful Dental Leader",
    enabled: true,
    triggerSlug: "where-should-canadian-dentists-invest-2027",
    recommendedSlug: "the-mindful-dental-leader",
    recommendedOption: null,
    // Demonstration value until the promotional percentage is approved.
    discountType: "percent",
    discountValue: 20,
    allowPromoCodes: false,
    startsAt: null,
    endsAt: null,
    badge: "Exclusive checkout offer",
    headline: "A little more learning. A lot more value.",
    message:
      "You're investing in your financial future. Now invest in yourself as a dental leader. Add this recommended course to your registration and unlock exclusive savings on both courses.",
    recommendationLabel: "Pairs perfectly with your selected course",
    savingsHeadline: "Better together. Even better for your wallet.",
    benefits: [
      "Recognize and prevent professional burnout.",
      "Build resilience and manage everyday pressures.",
      "Create a healthier, more supportive dental practice.",
    ],
    confirmationTitle: "Great choice! You've unlocked exclusive bundle savings.",
    confirmationSubtitle: "Two valuable courses. One smarter investment.",
  },
];

type CampaignRow = {
  id: string;
  name: string;
  enabled: boolean;
  trigger_slug: string;
  recommended_slug: string;
  recommended_option: string | null;
  discount_type: "percent" | "fixed";
  discount_value: number | string;
  allow_promo_codes: boolean;
  starts_at: string | null;
  ends_at: string | null;
  badge: string | null;
  headline: string | null;
  message: string | null;
  recommendation_label: string | null;
  savings_headline: string | null;
  benefits: unknown;
  confirmation_title: string | null;
  confirmation_subtitle: string | null;
};

const FALLBACK = DEFAULT_CAMPAIGNS[0];

function fromRow(r: CampaignRow): UpsellCampaign {
  return {
    id: r.id,
    name: r.name,
    enabled: r.enabled,
    triggerSlug: r.trigger_slug,
    recommendedSlug: r.recommended_slug,
    recommendedOption: r.recommended_option || null,
    discountType: r.discount_type === "fixed" ? "fixed" : "percent",
    discountValue: Number(r.discount_value) || 0,
    allowPromoCodes: Boolean(r.allow_promo_codes),
    startsAt: r.starts_at,
    endsAt: r.ends_at,
    badge: r.badge || FALLBACK.badge,
    headline: r.headline || FALLBACK.headline,
    message: r.message || FALLBACK.message,
    recommendationLabel: r.recommendation_label || FALLBACK.recommendationLabel,
    savingsHeadline: r.savings_headline || FALLBACK.savingsHeadline,
    benefits: Array.isArray(r.benefits) ? r.benefits.map(String).filter(Boolean).slice(0, 5) : [],
    confirmationTitle: r.confirmation_title || FALLBACK.confirmationTitle,
    confirmationSubtitle: r.confirmation_subtitle || FALLBACK.confirmationSubtitle,
  };
}

export function toRow(c: UpsellCampaign): CampaignRow & { updated_at: string } {
  return {
    id: c.id,
    name: c.name,
    enabled: c.enabled,
    trigger_slug: c.triggerSlug,
    recommended_slug: c.recommendedSlug,
    recommended_option: c.recommendedOption,
    discount_type: c.discountType,
    discount_value: c.discountValue,
    allow_promo_codes: c.allowPromoCodes,
    starts_at: c.startsAt,
    ends_at: c.endsAt,
    badge: c.badge,
    headline: c.headline,
    message: c.message,
    recommendation_label: c.recommendationLabel,
    savings_headline: c.savingsHeadline,
    benefits: c.benefits,
    confirmation_title: c.confirmationTitle,
    confirmation_subtitle: c.confirmationSubtitle,
    updated_at: new Date().toISOString(),
  };
}

export type CampaignSource = "supabase" | "defaults";

/** All campaigns: Supabase rows, plus any default not yet saved there. */
export async function loadCampaigns(): Promise<{ campaigns: UpsellCampaign[]; source: CampaignSource; error: string | null }> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return { campaigns: DEFAULT_CAMPAIGNS, source: "defaults", error: null };
  const { data, error } = await supabase.from("upsell_campaigns").select("*").order("id");
  if (error) return { campaigns: DEFAULT_CAMPAIGNS, source: "defaults", error: error.message };
  const saved = (data as CampaignRow[]).map(fromRow);
  const ids = new Set(saved.map((c) => c.id));
  return {
    campaigns: [...saved, ...DEFAULT_CAMPAIGNS.filter((d) => !ids.has(d.id))],
    source: "supabase",
    error: null,
  };
}

export async function getCampaign(id: string): Promise<UpsellCampaign | undefined> {
  return (await loadCampaigns()).campaigns.find((c) => c.id === id);
}

/** Within its start/end window and switched on. */
export function isCampaignLive(c: UpsellCampaign, now: Date = new Date()): boolean {
  if (!c.enabled) return false;
  if (c.startsAt && now.getTime() < Date.parse(c.startsAt)) return false;
  if (c.endsAt && now.getTime() > Date.parse(c.endsAt)) return false;
  return true;
}

/** The fee for a course + option, or null when it can't be bought online. */
export function coursePrice(course: Course, optionLabel: string | null): { price: number; option: string | null; originalPrice: number | null } | null {
  if (course.priceOptions?.length) {
    const opt = optionLabel
      ? course.priceOptions.find((o) => o.label === optionLabel)
      : course.priceOptions[0];
    if (!opt || !(opt.price > 0)) return null;
    return { price: opt.price, option: opt.label, originalPrice: opt.originalPrice ?? null };
  }
  if (!course.price || course.price <= 0) return null;
  return { price: course.price, option: null, originalPrice: course.originalPrice ?? null };
}

/** Open for online registration right now. */
export function isCourseBuyable(course: Course): boolean {
  return course.status !== "sold-out" && !course.externalUrl && isUpcoming(course);
}

export type ResolvedOffer = {
  campaign: UpsellCampaign;
  trigger: Course;
  triggerOption: string | null;
  recommended: Course;
  recommendedOption: string | null;
  recommendedOriginalPrice: number | null;
  couponCode: string | null;
  quote: BundleQuote;
};

/**
 * Server-side eligibility + pricing. Returns the offer for this checkout, or a
 * reason it doesn't apply. Used both to SHOW the offer and, again, to CHARGE
 * it, so a stale or tampered client can never pay a price the server didn't set.
 */
export async function resolveOffer(input: {
  triggerSlug: string;
  triggerOption: string | null;
  couponCode: string | null;
  campaignId?: string;
  /** Admin preview of a given campaign object: skip schedule + availability checks. */
  previewCampaign?: UpsellCampaign;
}): Promise<{ ok: true; offer: ResolvedOffer } | { ok: false; reason: string }> {
  const preview = Boolean(input.previewCampaign);
  const campaign =
    input.previewCampaign ??
    (await loadCampaigns()).campaigns.find((c) =>
      input.campaignId ? c.id === input.campaignId : c.triggerSlug === input.triggerSlug && isCampaignLive(c)
    );
  if (!campaign || campaign.triggerSlug !== input.triggerSlug) return { ok: false, reason: "no_campaign" };
  if (!preview && !isCampaignLive(campaign)) return { ok: false, reason: "expired" };
  if (campaign.recommendedSlug === campaign.triggerSlug) return { ok: false, reason: "no_campaign" };

  const trigger = getCourse(campaign.triggerSlug);
  const recommended = getCourse(campaign.recommendedSlug);
  if (!trigger || !recommended) return { ok: false, reason: "unavailable" };
  if (!preview && (!isCourseBuyable(trigger) || !isCourseBuyable(recommended))) return { ok: false, reason: "unavailable" };

  const t = coursePrice(trigger, input.triggerOption);
  const r = coursePrice(recommended, campaign.recommendedOption);
  if (!t || !r) return { ok: false, reason: "unavailable" };

  let couponDiscount = 0;
  const code = input.couponCode?.trim() || null;
  if (code) {
    if (!campaign.allowPromoCodes) return { ok: false, reason: "promo_not_combinable" };
    const applied = applyCoupon(code, t.price, trigger.slug);
    if (!applied.ok) return { ok: false, reason: "invalid_coupon" };
    if (applied.isFree) return { ok: false, reason: "promo_not_combinable" };
    couponDiscount = applied.discountAmount;
  }

  const quote = quoteBundle({
    triggerPrice: t.price,
    couponDiscount,
    addonPrice: r.price,
    discount: { type: campaign.discountType, value: campaign.discountValue },
  });
  if (quote.bundleDiscount <= 0) return { ok: false, reason: "no_discount" };

  return {
    ok: true,
    offer: {
      campaign,
      trigger,
      triggerOption: t.option,
      recommended,
      recommendedOption: r.option,
      recommendedOriginalPrice: r.originalPrice,
      couponCode: code,
      quote,
    },
  };
}

/** Short, honest line about what the bundle combines with. */
export function stackingNote(c: UpsellCampaign): string {
  return c.allowPromoCodes
    ? "Includes current early-bird pricing and can be combined with your promo code."
    : "Includes current early-bird pricing. Cannot be combined with other promo codes.";
}

/** Everything the upsell modal shows. Safe for the browser: no codes, no secrets. */
export type UpsellOffer = {
  campaignId: string;
  badge: string;
  headline: string;
  message: string;
  recommendationLabel: string;
  savingsHeadline: string;
  benefits: string[];
  confirmationTitle: string;
  confirmationSubtitle: string;
  stackingNote: string;
  trigger: { slug: string; title: string; option: string | null };
  course: {
    slug: string;
    title: string;
    subtitle: string | null;
    instructor: string;
    date: string;
    time: string | null;
    format: string | null;
    ce: string | null;
    image: string | null;
    option: string | null;
    price: number;
    originalPrice: number | null;
  };
  quote: BundleQuote;
};

export function toClientOffer(offer: ResolvedOffer): UpsellOffer {
  const { campaign, trigger, recommended, quote } = offer;
  return {
    campaignId: campaign.id,
    badge: campaign.badge,
    headline: campaign.headline,
    message: campaign.message,
    recommendationLabel: campaign.recommendationLabel,
    savingsHeadline: campaign.savingsHeadline,
    benefits: campaign.benefits,
    confirmationTitle: campaign.confirmationTitle,
    confirmationSubtitle: campaign.confirmationSubtitle,
    stackingNote: stackingNote(campaign),
    trigger: { slug: trigger.slug, title: trigger.title, option: offer.triggerOption },
    course: {
      slug: recommended.slug,
      title: recommended.title,
      subtitle: recommended.subtitle ?? null,
      instructor: recommended.instructor,
      date: recommended.date,
      time: recommended.time ?? null,
      format: recommended.format ?? null,
      ce: recommended.ceCredits ?? null,
      image: recommended.image ?? recommended.posterImage ?? null,
      option: offer.recommendedOption,
      price: quote.addonPrice,
      originalPrice: offer.recommendedOriginalPrice,
    },
    quote,
  };
}
