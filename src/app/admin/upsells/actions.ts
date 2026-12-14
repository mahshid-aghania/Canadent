"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/lib/admin-auth";
import { getCourse } from "@/lib/courses";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { DEFAULT_CAMPAIGNS, toRow, type UpsellCampaign } from "@/lib/upsell";

const str = (f: FormData, k: string, max = 600) => String(f.get(k) ?? "").trim().slice(0, max);

/** "2027-01-31T23:59" in Toronto time → ISO; blank → null. */
function torontoToISO(v: string): string | null {
  if (!v) return null;
  const m = v.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/);
  if (!m) return null;
  // Toronto is UTC−5 (EST) or UTC−4 (EDT); find the offset for that wall time.
  const asUtc = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
  for (const offset of [4, 5]) {
    const candidate = new Date(asUtc + offset * 3600_000);
    const wall = candidate.toLocaleString("sv-SE", { timeZone: "America/Toronto" }).slice(0, 16).replace(" ", "T");
    if (wall === v) return candidate.toISOString();
  }
  return new Date(asUtc + 5 * 3600_000).toISOString();
}

export async function saveCampaign(_prev: string | null, form: FormData): Promise<string | null> {
  if (!(await isAdminAuthed())) return "Your session has expired. Please sign in again.";
  const supabase = getSupabaseAdmin();
  if (!supabase) return "Saving needs the Supabase datastore (see supabase/README.md).";

  const triggerSlug = str(form, "triggerSlug", 200);
  const recommendedSlug = str(form, "recommendedSlug", 200);
  if (!getCourse(triggerSlug) || !getCourse(recommendedSlug)) return "Please choose both courses.";
  if (triggerSlug === recommendedSlug) return "The recommended course must be different from the trigger course.";

  const discountType = str(form, "discountType") === "fixed" ? "fixed" : "percent";
  const discountValue = Number(str(form, "discountValue"));
  if (!Number.isFinite(discountValue) || discountValue <= 0) return "Enter a discount greater than 0.";
  if (discountType === "percent" && discountValue > 90) return "A percentage discount can be at most 90%.";

  const startsAt = torontoToISO(str(form, "startsAt"));
  const endsAt = torontoToISO(str(form, "endsAt"));
  if (startsAt && endsAt && Date.parse(endsAt) <= Date.parse(startsAt)) return "The end date must be after the start date.";

  const existingId = str(form, "id", 100);
  const id =
    existingId ||
    `${triggerSlug.slice(0, 40)}--${recommendedSlug.slice(0, 40)}`.toLowerCase().replace(/[^a-z0-9-]+/g, "-");
  const d = DEFAULT_CAMPAIGNS[0];

  const campaign: UpsellCampaign = {
    id,
    name: str(form, "name", 120) || `${getCourse(triggerSlug)!.title} → ${getCourse(recommendedSlug)!.title}`,
    enabled: form.get("enabled") === "on",
    triggerSlug,
    recommendedSlug,
    recommendedOption: str(form, "recommendedOption", 120) || null,
    discountType,
    discountValue: Math.round(discountValue * 100) / 100,
    allowPromoCodes: form.get("allowPromoCodes") === "on",
    startsAt,
    endsAt,
    badge: str(form, "badge", 60) || d.badge,
    headline: str(form, "headline", 120) || d.headline,
    message: str(form, "message", 600) || d.message,
    recommendationLabel: str(form, "recommendationLabel", 120) || d.recommendationLabel,
    savingsHeadline: str(form, "savingsHeadline", 120) || d.savingsHeadline,
    benefits: str(form, "benefits", 1000)
      .split("\n")
      .map((b) => b.trim())
      .filter(Boolean)
      .slice(0, 5),
    confirmationTitle: str(form, "confirmationTitle", 160) || d.confirmationTitle,
    confirmationSubtitle: str(form, "confirmationSubtitle", 160) || d.confirmationSubtitle,
  };

  const { error } = await supabase.from("upsell_campaigns").upsert(toRow(campaign), { onConflict: "id" });
  if (error) return `Could not save: ${error.message}`;
  revalidatePath("/admin/upsells");
  redirect(`/admin/upsells?id=${encodeURIComponent(id)}&saved=1`);
}
