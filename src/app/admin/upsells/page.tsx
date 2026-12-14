import type { Metadata } from "next";
import Link from "next/link";
import { AlertCircle, BarChart3, CheckCircle2, Database, Lock, LogOut, Plus, Sparkles } from "lucide-react";
import { isAdminAuthed, adminAuthConfigured } from "@/lib/admin-auth";
import { courses, getCourse } from "@/lib/courses";
import {
  DEFAULT_CAMPAIGNS,
  isCampaignLive,
  loadCampaigns,
  resolveOffer,
  toClientOffer,
  type UpsellCampaign,
} from "@/lib/upsell";
import { loadUpsellStats, statsFor, type CampaignStats } from "@/lib/upsell-stats";
import { AdminLoginForm } from "../AdminLoginForm";
import { logout } from "../actions";
import { CampaignForm, type CampaignFormValues } from "./CampaignForm";
import { UpsellPreview } from "./UpsellPreview";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Checkout Upsells — Admin",
  robots: { index: false, follow: false },
};

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <section className="py-10 px-4" style={{ background: "linear-gradient(135deg, #0f2150, #1b3a8a)" }}>
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Sparkles className="h-6 w-6" style={{ color: "#c9a84c" }} aria-hidden="true" />
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white">Checkout Upsells</h1>
          </div>
          <Link href="/admin/registrations" className="text-sm text-white/70 hover:text-white underline">
            Registrations
          </Link>
        </div>
      </section>
      <section className="py-10 px-4" style={{ background: "#f5f7fb", minHeight: "60vh" }}>
        <div className="max-w-6xl mx-auto">{children}</div>
      </section>
    </>
  );
}

const cad = (cents: number) =>
  `$${(cents / 100).toLocaleString("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const pct = (num: number, den: number) => (den > 0 ? `${Math.round((num / den) * 1000) / 10}%` : "—");

/** ISO → "YYYY-MM-DDTHH:mm" in Toronto time, for datetime-local inputs. */
function toTorontoLocal(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleString("sv-SE", { timeZone: "America/Toronto" }).slice(0, 16).replace(" ", "T");
}

function toForm(c: UpsellCampaign): CampaignFormValues {
  return {
    id: c.id,
    name: c.name,
    enabled: c.enabled,
    triggerSlug: c.triggerSlug,
    recommendedSlug: c.recommendedSlug,
    recommendedOption: c.recommendedOption ?? "",
    discountType: c.discountType,
    discountValue: c.discountValue,
    allowPromoCodes: c.allowPromoCodes,
    startsAt: toTorontoLocal(c.startsAt),
    endsAt: toTorontoLocal(c.endsAt),
    badge: c.badge,
    headline: c.headline,
    message: c.message,
    recommendationLabel: c.recommendationLabel,
    savingsHeadline: c.savingsHeadline,
    benefits: c.benefits.join("\n"),
    confirmationTitle: c.confirmationTitle,
    confirmationSubtitle: c.confirmationSubtitle,
  };
}

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="card p-4">
      <div className="text-xs font-medium text-[#1a1a2e]/55">{label}</div>
      <div className="font-heading text-2xl font-bold text-[#0f2150] mt-1">{value}</div>
      {hint && <div className="text-[11px] text-[#1a1a2e]/45 mt-0.5">{hint}</div>}
    </div>
  );
}

function Analytics({ s, fullFunnel }: { s: CampaignStats; fullFunnel: boolean }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {fullFunnel && <Stat label="Upsell displayed" value={String(s.displayed)} />}
      {fullFunnel && <Stat label="Accepted" value={String(s.accepted)} hint={`${pct(s.accepted, s.displayed)} of displays`} />}
      {fullFunnel && <Stat label="Declined" value={String(s.declined)} hint={`${pct(s.declined, s.displayed)} of displays`} />}
      {fullFunnel && <Stat label="Course removed after adding" value={String(s.removed)} />}
      <Stat label="Bundle purchases completed" value={String(s.purchased)} />
      {fullFunnel && <Stat label="Upsell conversion rate" value={pct(s.purchased, s.displayed)} hint="Purchases ÷ displays" />}
      <Stat label="Additional revenue" value={cad(s.addonRevenueCents)} hint="Added course, before HST" />
      <Stat label="Total discounts awarded" value={cad(s.discountCents)} hint="Before HST" />
      <Stat label="Bundle order value" value={cad(s.orderTotalCents)} hint="Charged incl. HST" />
    </div>
  );
}

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function AdminUpsellsPage({ searchParams }: Props) {
  if (!adminAuthConfigured()) {
    return (
      <Shell>
        <div className="card p-8 max-w-md mx-auto text-center">
          <Lock className="h-8 w-8 mx-auto mb-4" style={{ color: "#1b3a8a" }} />
          <h2 className="font-heading text-xl font-bold text-[#0f2150] mb-2">Admin area not configured</h2>
        </div>
      </Shell>
    );
  }
  if (!(await isAdminAuthed())) {
    return (
      <Shell>
        <div className="card p-8 max-w-md mx-auto">
          <div className="text-center mb-6">
            <Lock className="h-8 w-8 mx-auto mb-3" style={{ color: "#1b3a8a" }} />
            <h2 className="font-heading text-xl font-bold text-[#0f2150]">Staff sign in</h2>
          </div>
          <AdminLoginForm />
        </div>
      </Shell>
    );
  }

  const sp = await searchParams;
  const pick = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);
  const [{ campaigns, source, error }, stats] = await Promise.all([loadCampaigns(), loadUpsellStats()]);
  const canSave = source === "supabase";
  const isNew = pick("new") === "1";
  const selected: UpsellCampaign = isNew
    ? { ...DEFAULT_CAMPAIGNS[0], id: "", name: "", enabled: false }
    : campaigns.find((c) => c.id === pick("id")) ?? campaigns[0];

  const previewRes = await resolveOffer({
    triggerSlug: selected.triggerSlug,
    triggerOption: null,
    couponCode: null,
    previewCampaign: selected,
  });
  const preview = previewRes.ok ? toClientOffer(previewRes.offer) : null;

  const courseOpts = courses
    .filter((c) => (c.price ?? 0) > 0 || (c.priceOptions?.length ?? 0) > 0)
    .map((c) => ({ slug: c.slug, title: c.title, options: (c.priceOptions ?? []).map((o) => o.label) }));

  return (
    <Shell>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
          style={canSave ? { background: "#e6f4ea", color: "#256b3e" } : { background: "#fef3e2", color: "#b45309" }}
        >
          <Database className="h-3.5 w-3.5" />
          {canSave ? "Campaigns saved in Supabase" : "Using built-in default campaign (read-only)"}
        </span>
        <form action={logout}>
          <button className="inline-flex items-center gap-1.5 text-sm text-[#1a1a2e]/60 hover:text-[#0f2150]">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </form>
      </div>

      {!canSave && (
        <div className="card p-5 mb-6 flex gap-3" style={{ borderLeft: "4px solid #b45309" }}>
          <AlertCircle className="h-5 w-5 shrink-0" style={{ color: "#b45309" }} />
          <div className="text-sm text-[#1a1a2e]/75">
            <p className="font-semibold text-[#0f2150]">Editing and full analytics need one-time database setup.</p>
            <p className="mt-1">
              Run <code className="text-xs bg-[#f5f7fb] px-1.5 py-0.5 rounded">supabase/migrations/20261214120000_upsell_campaigns.sql</code>{" "}
              in the Supabase SQL editor (and make sure the Supabase environment variables are set on Vercel). Until
              then the offer runs with the default settings shown below, and analytics show completed bundle purchases
              from Stripe.
            </p>
            {error && <p className="mt-1 text-xs text-[#b91c1c]">Supabase: {error}</p>}
          </div>
        </div>
      )}
      {pick("saved") === "1" && (
        <div className="card p-4 mb-6 flex items-center gap-2 text-sm" style={{ color: "#15803d" }}>
          <CheckCircle2 className="h-4 w-4" /> Campaign saved. Changes apply to the next checkout.
        </div>
      )}

      {/* Campaign list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        {campaigns.map((c) => {
          const s = statsFor(stats, c.id);
          const live = isCampaignLive(c);
          const active = !isNew && c.id === selected.id;
          return (
            <Link
              key={c.id}
              href={`/admin/upsells?id=${encodeURIComponent(c.id)}`}
              className="card p-5 block transition-shadow hover:shadow-lg"
              style={active ? { outline: "2px solid #c9a84c" } : undefined}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-heading font-bold text-[#0f2150]">{c.name}</span>
                <span
                  className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                  style={live ? { background: "#ecfdf3", color: "#15803d" } : { background: "#f1f5f9", color: "#64748b" }}
                >
                  {live ? "LIVE" : c.enabled ? "SCHEDULED / ENDED" : "OFF"}
                </span>
              </div>
              <p className="text-xs text-[#1a1a2e]/60 mt-1">
                {getCourse(c.triggerSlug)?.title ?? c.triggerSlug} → {getCourse(c.recommendedSlug)?.title ?? c.recommendedSlug}
              </p>
              <p className="text-xs text-[#1a1a2e]/60 mt-0.5">
                {c.discountType === "percent" ? `${c.discountValue}% off both courses` : `$${c.discountValue} off the pair`}
                {c.allowPromoCodes ? " · stacks with promo codes" : " · no promo-code stacking"}
              </p>
              <p className="text-xs text-[#0f2150] mt-3 font-medium">
                {stats.source === "supabase" ? `${s.displayed} shown · ${s.accepted} accepted · ` : ""}
                {s.purchased} purchased · {cad(s.addonRevenueCents)} added revenue
              </p>
            </Link>
          );
        })}
        {canSave && (
          <Link
            href="/admin/upsells?new=1"
            className="card p-5 flex items-center justify-center gap-2 text-sm font-semibold text-[#1b3a8a] border-dashed"
            style={isNew ? { outline: "2px solid #c9a84c" } : undefined}
          >
            <Plus className="h-4 w-4" /> New campaign
          </Link>
        )}
      </div>

      {/* Analytics for the selected campaign */}
      {!isNew && (
        <div className="mb-10">
          <h2 className="font-heading text-xl font-bold text-[#0f2150] mb-1 flex items-center gap-2">
            <BarChart3 className="h-5 w-5" style={{ color: "#c9a84c" }} /> Performance: {selected.name}
          </h2>
          <p className="text-xs text-[#1a1a2e]/55 mb-4">
            {stats.source === "supabase"
              ? "All funnel events from the upsell_events table."
              : stats.source === "stripe"
                ? "Completed bundle purchases from Stripe (last 12 months). Display/accept/decline counts start once the database tables exist."
                : "No analytics source available."}
          </p>
          <Analytics s={statsFor(stats, selected.id)} fullFunnel={stats.source === "supabase"} />
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_1.1fr] gap-10 items-start">
        <div className="card p-6">
          <CampaignForm key={selected.id || "new"} values={toForm(selected)} courses={courseOpts} canSave={canSave} />
        </div>
        <div>
          <h2 className="font-heading text-xl font-bold text-[#0f2150] mb-1">Preview</h2>
          <p className="text-xs text-[#1a1a2e]/55 mb-4">
            Shows the saved settings with today&apos;s course prices. Save to refresh it.
          </p>
          {preview ? (
            <UpsellPreview offer={preview} />
          ) : (
            <div className="card p-6 text-sm text-[#1a1a2e]/65">
              No preview: one of the courses has no online price, or the discount is zero.
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}
