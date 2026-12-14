"use client";
import { useActionState } from "react";
import { AlertCircle, Save } from "lucide-react";
import { saveCampaign } from "./actions";

type CourseOpt = { slug: string; title: string; options: string[] };

export type CampaignFormValues = {
  id: string;
  name: string;
  enabled: boolean;
  triggerSlug: string;
  recommendedSlug: string;
  recommendedOption: string;
  discountType: "percent" | "fixed";
  discountValue: number;
  allowPromoCodes: boolean;
  startsAt: string;
  endsAt: string;
  badge: string;
  headline: string;
  message: string;
  recommendationLabel: string;
  savingsHeadline: string;
  benefits: string;
  confirmationTitle: string;
  confirmationSubtitle: string;
};

const input =
  "w-full rounded-lg border border-[#e2e8f0] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c]/50";
const labelCls = "block text-xs font-semibold text-[#0f2150] mb-1";

export function CampaignForm({
  values,
  courses,
  canSave,
}: {
  values: CampaignFormValues;
  courses: CourseOpt[];
  canSave: boolean;
}) {
  const [error, action, pending] = useActionState(saveCampaign, null);
  const recommended = courses.find((c) => c.slug === values.recommendedSlug);

  return (
    <form action={action} className="space-y-6">
      <input type="hidden" name="id" value={values.id} />

      <fieldset className="space-y-4">
        <legend className="font-heading text-lg font-bold text-[#0f2150] mb-2">Campaign</legend>
        <label className="flex items-center gap-2 text-sm font-semibold text-[#0f2150]">
          <input type="checkbox" name="enabled" defaultChecked={values.enabled} className="h-4 w-4 accent-[#15803d]" />
          Enabled (shown to customers during its dates)
        </label>
        <div>
          <label className={labelCls} htmlFor="name">Internal name</label>
          <input id="name" name="name" defaultValue={values.name} className={input} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls} htmlFor="triggerSlug">Trigger course (being registered)</label>
            <select id="triggerSlug" name="triggerSlug" defaultValue={values.triggerSlug} className={input}>
              {courses.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
            </select>
          </div>
          <div>
            <label className={labelCls} htmlFor="recommendedSlug">Recommended course</label>
            <select id="recommendedSlug" name="recommendedSlug" defaultValue={values.recommendedSlug} className={input}>
              {courses.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className={labelCls} htmlFor="recommendedOption">Recommended attendance option</label>
          <input
            id="recommendedOption"
            name="recommendedOption"
            defaultValue={values.recommendedOption}
            list="recommended-options"
            placeholder="Leave blank for the course's first option"
            className={input}
          />
          <datalist id="recommended-options">
            {(recommended?.options ?? []).map((o) => <option key={o} value={o} />)}
          </datalist>
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="font-heading text-lg font-bold text-[#0f2150] mb-2">Discount &amp; schedule</legend>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelCls} htmlFor="discountType">Discount type</label>
            <select id="discountType" name="discountType" defaultValue={values.discountType} className={input}>
              <option value="percent">Percentage of both courses</option>
              <option value="fixed">Fixed dollar amount (CAD)</option>
            </select>
          </div>
          <div>
            <label className={labelCls} htmlFor="discountValue">Discount value</label>
            <input id="discountValue" name="discountValue" type="number" min="0.01" step="0.01" defaultValue={values.discountValue} className={input} />
          </div>
        </div>
        <label className="flex items-start gap-2 text-sm text-[#1a1a2e]/80">
          <input type="checkbox" name="allowPromoCodes" defaultChecked={values.allowPromoCodes} className="h-4 w-4 mt-0.5 accent-[#15803d]" />
          <span>
            <strong className="text-[#0f2150]">Allow stacking with promo codes.</strong> The bundle discount is always
            calculated on current prices (early-bird included). When unticked, customers who entered a promo code are
            not shown the offer.
          </span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls} htmlFor="startsAt">Starts (Toronto time, optional)</label>
            <input id="startsAt" name="startsAt" type="datetime-local" defaultValue={values.startsAt} className={input} />
          </div>
          <div>
            <label className={labelCls} htmlFor="endsAt">Ends (Toronto time, optional)</label>
            <input id="endsAt" name="endsAt" type="datetime-local" defaultValue={values.endsAt} className={input} />
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="font-heading text-lg font-bold text-[#0f2150] mb-2">Messaging</legend>
        {([
          ["badge", "Badge"],
          ["headline", "Headline"],
          ["recommendationLabel", "Recommendation label"],
          ["savingsHeadline", "Savings headline"],
          ["confirmationTitle", "Confirmation message"],
          ["confirmationSubtitle", "Confirmation subtitle"],
        ] as const).map(([k, l]) => (
          <div key={k}>
            <label className={labelCls} htmlFor={k}>{l}</label>
            <input id={k} name={k} defaultValue={values[k]} className={input} />
          </div>
        ))}
        <div>
          <label className={labelCls} htmlFor="message">Supporting message</label>
          <textarea id="message" name="message" rows={3} defaultValue={values.message} className={input} />
        </div>
        <div>
          <label className={labelCls} htmlFor="benefits">Benefits (one per line, up to 5)</label>
          <textarea id="benefits" name="benefits" rows={4} defaultValue={values.benefits} className={input} />
        </div>
      </fieldset>

      {error && (
        <div role="alert" className="flex items-start gap-2 rounded-lg px-3 py-2.5 text-sm" style={{ background: "#fee2e2", color: "#b91c1c" }}>
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          {error}
        </div>
      )}
      <button type="submit" disabled={pending || !canSave} className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
        <Save className="h-4 w-4" aria-hidden="true" />
        {pending ? "Saving…" : "Save campaign"}
      </button>
      {!canSave && (
        <p className="text-xs text-[#b45309]">Saving is turned off until the upsell tables exist in Supabase (see the notice above).</p>
      )}
    </form>
  );
}
