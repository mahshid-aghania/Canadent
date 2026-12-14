"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AlertCircle, Check, Lock, Sparkles, X } from "lucide-react";
import type { UpsellOffer } from "@/lib/upsell";
import { formatCAD } from "@/lib/upsell-pricing";
import { TAX_LABEL } from "@/lib/tax";

const GREEN = "#15803d";
const GREEN_SOFT = "#ecfdf3";
const NAVY = "#0f2150";

/** Smoothly animates a number toward its target (respects reduced motion). */
function useAnimatedNumber(target: number, duration = 650): number {
  const [value, setValue] = useState(target);
  const fromRef = useRef(target);
  useEffect(() => {
    const from = fromRef.current;
    fromRef.current = target;
    if (from === target) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(from + (target - from) * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

interface Props {
  offer: UpsellOffer;
  /** Customer has added the recommended course. */
  accepted: boolean;
  pending?: boolean;
  error?: string | null;
  onAccept: () => void;
  onRemove: () => void;
  /** Continue with the original single-course registration. */
  onDecline: () => void;
  /** Pay for the bundle. */
  onPayBundle: () => void;
  /** Close without choosing (Esc / ✕). Treated as "decide later" by the caller. */
  onClose: () => void;
  /** Admin preview: rendered inline in a frame, no portal-level effects. */
  preview?: "desktop" | "mobile";
}

export function UpsellModal({
  offer,
  accepted,
  pending = false,
  error = null,
  onAccept,
  onRemove,
  onDecline,
  onPayBundle,
  onClose,
  preview,
}: Props) {
  const q = offer.quote;
  const c = offer.course;
  const dialogRef = useRef<HTMLDivElement>(null);
  const primaryRef = useRef<HTMLButtonElement>(null);

  const shownSubtotal = useAnimatedNumber(accepted ? q.newSubtotal : q.combinedSubtotal);
  const shownTotal = useAnimatedNumber(accepted ? q.total : q.originalTotal);

  // Focus, Esc, scroll lock and a simple focus trap (skipped in admin preview).
  useEffect(() => {
    if (preview) return;
    primaryRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !pending) {
        e.preventDefault();
        onClose();
      }
      if (e.key === "Tab" && dialogRef.current) {
        const nodes = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [preview, pending, onClose]);

  const isMobilePreview = preview === "mobile";
  const spinner = (
    <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z" />
    </svg>
  );

  const sheet = (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal={preview ? undefined : true}
      aria-labelledby="upsell-title"
      aria-describedby="upsell-message"
      className={`upsell-sheet relative w-full bg-white overflow-y-auto overscroll-contain ${
        isMobilePreview
          ? "rounded-t-[28px] max-h-[640px]"
          : preview
            ? "rounded-[28px] max-w-[560px] max-h-[760px]"
            : "rounded-t-[28px] sm:rounded-[28px] sm:max-w-[560px] max-h-[92vh] sm:max-h-[90vh]"
      }`}
      style={{ boxShadow: "0 -8px 40px rgba(15,33,80,0.18), 0 30px 80px rgba(15,33,80,0.28)" }}
    >
      {/* Grab handle (mobile sheet) */}
      <div className={`${isMobilePreview ? "flex" : preview ? "hidden" : "flex sm:hidden"} justify-center pt-3`} aria-hidden="true">
        <span className="h-1.5 w-10 rounded-full bg-[#1a1a2e]/15" />
      </div>

      <button
        type="button"
        onClick={onClose}
        disabled={pending}
        aria-label="Close offer"
        className="absolute right-4 top-4 z-10 h-9 w-9 rounded-full flex items-center justify-center bg-[#f3f5f9] text-[#1a1a2e]/60 hover:bg-[#e8ecf3] hover:text-[#0f2150] transition-colors"
      >
        <X className="h-4 w-4" />
      </button>

      <div className="px-5 sm:px-7 pt-5 sm:pt-6 pb-4">
        {/* Header */}
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em]"
          style={{ background: GREEN_SOFT, color: GREEN }}
        >
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          {offer.badge}
        </span>

        {accepted ? (
          <div className="upsell-fade mt-4 flex items-start gap-3" role="status" aria-live="polite">
            <span className="upsell-check shrink-0 h-10 w-10 rounded-full flex items-center justify-center" style={{ background: GREEN }}>
              <Check className="h-5 w-5 text-white" strokeWidth={3} aria-hidden="true" />
            </span>
            <div>
              <h2 id="upsell-title" className="font-heading text-lg sm:text-2xl font-bold leading-snug" style={{ color: NAVY }}>
                {offer.confirmationTitle}
              </h2>
              <p id="upsell-message" className="text-sm text-[#1a1a2e]/60 mt-1">{offer.confirmationSubtitle}</p>
            </div>
          </div>
        ) : (
          <>
            <h2 id="upsell-title" className="font-heading text-[1.3rem] sm:text-[1.5rem] font-bold leading-tight mt-3 pr-8" style={{ color: NAVY }}>
              {offer.headline}
            </h2>
            <p id="upsell-message" className="sr-only">{offer.message}</p>
          </>
        )}

        {/* Compact course card */}
        <div
          className={`mt-4 flex items-center gap-3 rounded-2xl border p-3 transition-colors duration-300 ${accepted ? "upsell-card--on" : ""}`}
          style={{ borderColor: accepted ? "rgba(21,128,61,0.45)" : "#e6ebf3", background: accepted ? "#fbfefc" : "#fff" }}
        >
          {c.image && (
            <div className="relative shrink-0 w-[64px] aspect-[4/5] rounded-lg overflow-hidden bg-[#0f2150]">
              <Image src={c.image} alt={`${c.title} poster`} fill sizes="64px" className="object-cover" />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h3 className="font-heading text-base font-bold leading-snug" style={{ color: NAVY }}>{c.title}</h3>
            <p className="text-[12.5px] text-[#1a1a2e]/60 mt-0.5">
              {[c.date, c.ce].filter(Boolean).join(" · ")}
            </p>
            <div className="mt-1 flex items-baseline gap-2 text-sm">
              <span className="line-through text-[#1a1a2e]/40">${formatCAD(c.price)}</span>
              <span className="font-semibold" style={{ color: GREEN }}>Save {q.effectivePercent}% on both</span>
            </div>
          </div>
          {accepted && (
            <button
              type="button"
              onClick={onRemove}
              disabled={pending}
              className="shrink-0 self-start text-xs font-semibold underline underline-offset-2 text-[#1a1a2e]/55 hover:text-[#b91c1c] disabled:opacity-50"
            >
              Remove
            </button>
          )}
        </div>

        {error && (
          <div role="alert" className="mt-4 flex items-start gap-2 rounded-lg px-3 py-2.5 text-sm" style={{ background: "#fee2e2", color: "#b91c1c" }}>
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
            {error}
          </div>
        )}
      </div>

      {/* Actions — sticky at the bottom of the sheet */}
      <div className="sticky bottom-0 bg-white/95 backdrop-blur px-5 sm:px-7 pt-3 pb-5 border-t border-[#eef1f6]">
        {/* Always-visible savings strip, so the value is never below the fold */}
        <div className="mb-2.5 flex items-center justify-between gap-3 text-[13px] sm:text-sm" aria-hidden="true">
          <span className="text-[#1a1a2e]/60">
            Both courses{" "}
            <span className="line-through text-[#1a1a2e]/40">${formatCAD(q.combinedSubtotal)}</span>{" "}
            <span className="font-bold tabular-nums" style={{ color: NAVY }}>${formatCAD(accepted ? shownSubtotal : q.newSubtotal)}</span>
            <span className="text-[#1a1a2e]/45 whitespace-nowrap"> + {TAX_LABEL}</span>
          </span>
          <span className="shrink-0 rounded-full px-2.5 py-1 text-xs font-bold" style={{ background: GREEN_SOFT, color: GREEN }}>
            Save ${formatCAD(q.bundleDiscount)}
          </span>
        </div>
        {accepted ? (
          <>
            <button
              ref={primaryRef}
              type="button"
              onClick={onPayBundle}
              disabled={pending}
              className="upsell-primary w-full rounded-2xl px-5 py-3.5 sm:py-4 text-[15px] sm:text-base font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-60"
              style={{ background: GREEN }}
            >
              {pending ? spinner : <Lock className="h-4 w-4" aria-hidden="true" />}
              {pending ? "Redirecting to secure payment…" : `Continue to secure payment — $${formatCAD(shownTotal)}`}
            </button>
          </>
        ) : (
          <>
            <button
              ref={primaryRef}
              type="button"
              onClick={onAccept}
              disabled={pending}
              className="upsell-primary w-full rounded-2xl px-5 py-3.5 sm:py-4 text-[15px] sm:text-base font-semibold text-white disabled:opacity-60"
              style={{ background: GREEN }}
            >
              Add course &amp; save ${formatCAD(q.bundleDiscount)}
            </button>
            <button
              type="button"
              onClick={onDecline}
              disabled={pending}
              className="mt-2 w-full rounded-xl px-4 py-2.5 text-sm font-semibold text-[#1a1a2e]/65 hover:text-[#0f2150] hover:bg-[#f3f5f9] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {pending && spinner}
              No thanks, continue to payment
            </button>
          </>
        )}
      </div>
    </div>
  );

  if (preview) return sheet;

  return (
    <div className="fixed inset-0 z-[1100] flex items-end sm:items-center justify-center sm:p-6">
      <div
        className="upsell-backdrop absolute inset-0"
        style={{ background: "rgba(15,33,80,0.35)", backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)" }}
        onClick={pending ? undefined : onClose}
        aria-hidden="true"
      />
      {sheet}
    </div>
  );
}
