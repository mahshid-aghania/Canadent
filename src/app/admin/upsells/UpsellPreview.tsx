"use client";
import { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { UpsellModal } from "@/components/UpsellModal";
import type { UpsellOffer } from "@/lib/upsell";

/** Inert, interactive preview of the modal in desktop and mobile frames. */
export function UpsellPreview({ offer }: { offer: UpsellOffer }) {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [accepted, setAccepted] = useState(false);
  const noop = () => {};

  const tab = (d: "desktop" | "mobile", Icon: typeof Monitor, label: string) => (
    <button
      type="button"
      onClick={() => setDevice(d)}
      aria-pressed={device === d}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
        device === d ? "bg-[#0f2150] text-white" : "bg-white text-[#0f2150] border border-[#e2e8f0]"
      }`}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {label}
    </button>
  );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {tab("desktop", Monitor, "Desktop")}
        {tab("mobile", Smartphone, "Mobile")}
        <span className="mx-1 h-5 w-px bg-[#e2e8f0]" aria-hidden="true" />
        <button
          type="button"
          onClick={() => setAccepted((a) => !a)}
          className="rounded-full px-3 py-1.5 text-xs font-semibold border border-[#a7f3d0] text-[#15803d] bg-[#ecfdf3]"
        >
          {accepted ? "Show offer state" : "Show accepted state"}
        </button>
      </div>

      {device === "desktop" ? (
        <div
          className="rounded-2xl p-6 sm:p-10 flex justify-center"
          style={{ background: "rgba(15,33,80,0.35)", backdropFilter: "blur(4px)" }}
        >
          <UpsellModal
            offer={offer}
            accepted={accepted}
            onAccept={() => setAccepted(true)}
            onRemove={() => setAccepted(false)}
            onDecline={noop}
            onPayBundle={noop}
            onClose={noop}
            preview="desktop"
          />
        </div>
      ) : (
        <div className="flex justify-center">
          <div
            className="relative w-[375px] h-[760px] rounded-[44px] border-[10px] border-[#111] overflow-hidden flex flex-col justify-end"
            style={{ background: "rgba(15,33,80,0.35)" }}
          >
            <UpsellModal
              offer={offer}
              accepted={accepted}
              onAccept={() => setAccepted(true)}
              onRemove={() => setAccepted(false)}
              onDecline={noop}
              onPayBundle={noop}
              onClose={noop}
              preview="mobile"
            />
          </div>
        </div>
      )}
    </div>
  );
}
