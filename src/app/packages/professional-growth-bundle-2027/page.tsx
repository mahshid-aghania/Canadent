import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  Briefcase,
  CalendarDays,
  Check,
  ChevronLeft,
  Clock,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  Stethoscope,
  Wrench,
} from "lucide-react";
import { PackageRegisterButton } from "@/components/PackageRegisterButton";
import { growthBundle2027, allocationSum, isOfferExpired } from "@/lib/package";
import { getCourse } from "@/lib/courses";
import { TAX_PERCENTAGE, TAX_SUFFIX, taxOn, totalWithTax } from "@/lib/tax";

// Re-render hourly so the page switches to "offer ended" after Dec 31, 2026.
export const revalidate = 3600;

const pkg = growthBundle2027;
const REGULAR = pkg.regularCAD ?? pkg.totalCAD;
const SAVINGS = REGULAR - pkg.totalCAD;
const SAVINGS_PCT = Math.floor((SAVINGS / REGULAR) * 100);
const OG_IMAGE = "/course-financial-masterclass-2027-v6.jpg";

function money(n: number) {
  return n.toLocaleString("en-CA", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}
function money2(n: number) {
  return n.toLocaleString("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export const metadata: Metadata = {
  metadataBase: new URL("https://www.canadent.net"),
  title: "CANADENT 2027 Professional Growth Bundle",
  description: `Four 2027 CanaDent educational events — clinical, business, leadership and hands-on implant training — for $${money(pkg.totalCAD)} CAD (plus HST). Year-end offer until December 31, 2026.`,
  alternates: { canonical: pkg.route },
  // Shared by direct link only: kept out of search results and site navigation.
  robots: { index: false, follow: false },
  openGraph: {
    title: "The CANADENT 2027 Professional Growth Bundle",
    description: `Four educational events. One smart investment. $${money(pkg.totalCAD)} CAD (regular $${money(REGULAR)}) — until December 31, 2026.`,
    url: pkg.route,
    type: "website",
    images: [{ url: OG_IMAGE, width: 1080, height: 1350, alt: "CANADENT 2027 Professional Growth Bundle" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The CANADENT 2027 Professional Growth Bundle",
    description: `Four 2027 events for $${money(pkg.totalCAD)} CAD — save over ${SAVINGS_PCT}%. Until Dec 31, 2026.`,
    images: [OG_IMAGE],
  },
};

const PILLARS = [
  {
    icon: Stethoscope,
    title: "Clinical Excellence",
    text: "Advanced implant dentistry and orthodontic techniques.",
  },
  {
    icon: Briefcase,
    title: "Business Growth",
    text: "Financial planning, taxation, insurance, and legal strategies.",
  },
  {
    icon: HeartHandshake,
    title: "Leadership & Soft Skills",
    text: "Resilience, mindfulness, and team well-being.",
  },
  {
    icon: Wrench,
    title: "Practical Learning",
    text: "Hands-on training, real-world cases, and actionable strategies.",
  },
];

export default function ProfessionalGrowthBundlePage() {
  const expired = isOfferExpired(pkg);
  const subtotal = pkg.totalCAD;
  const tax = taxOn(subtotal);
  const grandTotal = totalWithTax(subtotal);
  const totalsMatch = allocationSum(pkg) === pkg.totalCAD;

  const events = pkg.courses.map((c, i) => {
    const course = c.slug ? getCourse(c.slug) : undefined;
    return {
      ...c,
      number: String(i + 1).padStart(2, "0"),
      date: course?.date ?? null,
      time: course?.time ?? null,
      format: course?.format ?? null,
      ce: course?.ceCredits ?? null,
    };
  });

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: pkg.productName,
    description:
      "Four CanaDent 2027 educational events — clinical training, business and financial expertise, leadership and well-being — in one package.",
    brand: { "@type": "Brand", name: "CanaDent Education Center" },
    image: `https://www.canadent.net${OG_IMAGE}`,
    url: `https://www.canadent.net${pkg.route}`,
    offers: {
      "@type": "Offer",
      price: String(pkg.totalCAD),
      priceCurrency: "CAD",
      priceValidUntil: "2026-12-31",
      availability: expired ? "https://schema.org/Discontinued" : "https://schema.org/InStock",
      url: `https://www.canadent.net${pkg.route}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden px-4 pt-14 pb-20"
        style={{ background: "radial-gradient(1200px 600px at 85% 10%, #2a4fb0 0%, #1b3a8a 35%, #0f2150 75%)" }}
      >
        <div
          className="pointer-events-none absolute -left-40 -bottom-40 h-[420px] w-[420px] rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #c9a84c 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto">
          <nav className="text-sm text-white/50 mb-8 flex items-center gap-1.5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#c9a84c] transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white">2027 Professional Growth Bundle</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center">
            <div>
              <span
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold tracking-wider uppercase mb-6"
                style={{ background: "rgba(201,168,76,0.15)", color: "#e7cf8a", border: "1px solid rgba(201,168,76,0.45)" }}
              >
                {!expired && <span className="pulse-dot" aria-hidden="true" />}
                {expired ? "Year-end offer ended" : "Year-End Offer · Until December 31, 2026"}
              </span>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-white leading-[1.08] mb-5">
                The CANADENT 2027
                <span className="block" style={{ color: "#c9a84c" }}>Professional Growth Bundle</span>
              </h1>

              <p className="font-heading text-lg sm:text-xl text-white/90 font-semibold mb-4">
                Master Your Clinical Skills. Strengthen Your Practice. Invest in Yourself.
              </p>
              <p className="text-white/70 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
                Start 2027 with a comprehensive professional development package designed for dentists who want to grow
                beyond clinical excellence.
              </p>

              <div className="flex flex-wrap items-end gap-x-4 gap-y-2 mb-2">
                <span className="font-heading text-5xl sm:text-6xl font-bold text-white">
                  ${money(pkg.totalCAD)}
                  <span className="text-2xl align-middle text-white/70"> CAD</span>
                </span>
                <span className="pb-2 text-xl text-white/45 line-through">${money(REGULAR)}</span>
                <span
                  className="mb-2 rounded-md px-2.5 py-1 text-xs font-bold uppercase tracking-wide"
                  style={{ background: "#c9a84c", color: "#0f2150" }}
                >
                  Save ${money(SAVINGS)}
                </span>
              </div>
              <p className={`text-white/55 text-sm ${expired ? "mb-8" : "mb-3"}`}>
                {TAX_SUFFIX} · Four educational events · One single payment
              </p>
              {!expired && (
                <p className="text-sm font-semibold mb-8" style={{ color: "#c9a84c" }}>
                  Limited-time offer: this discount is only available until the end of the year (December 31, 2026).
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <a href="#register" className="btn-primary">
                  {expired ? "Contact Us" : "Get the Bundle"}
                </a>
                <a href="#included" className="btn-outline-white">See What&apos;s Included</a>
              </div>
            </div>

            {/* Poster collage */}
            <div className="relative mx-auto w-full max-w-[520px]">
              <div className="grid grid-cols-2 gap-4 sm:gap-5">
                {events.map((e, i) => (
                  <div
                    key={e.number}
                    className={`relative rounded-2xl overflow-hidden ${i % 2 === 1 ? "translate-y-6" : ""}`}
                    style={{
                      aspectRatio: "4 / 5",
                      background: "#0f2150",
                      boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
                      border: "1px solid rgba(255,255,255,0.12)",
                    }}
                  >
                    {e.image && (
                      <Image
                        src={e.image}
                        alt={`${e.title} poster`}
                        fill
                        priority={i < 2}
                        className="object-contain"
                        sizes="(max-width: 1024px) 45vw, 250px"
                      />
                    )}
                    <span
                      className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold"
                      style={{ background: "rgba(15,33,80,0.85)", color: "#e7cf8a" }}
                    >
                      {e.number}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Intro strip ── */}
      <section className="px-4 py-14 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg sm:text-xl text-[#1a1a2e]/75 leading-relaxed">
            The CANADENT 2027 Professional Growth Bundle brings together{" "}
            <strong className="text-[#0f2150]">four carefully selected educational events</strong> during the first half
            of 2027, combining advanced clinical training, business and financial expertise, leadership, and personal
            well-being.
          </p>
          <p className="font-heading text-2xl sm:text-3xl font-bold text-[#0f2150] mt-6">
            One package. Multiple dimensions of professional growth.{" "}
            <span style={{ color: "#c9a84c" }}>Exceptional value.</span>
          </p>
        </div>
      </section>

      {/* ── What's included ── */}
      <section id="included" className="px-4 py-16 scroll-mt-20" style={{ background: "#f5f7fb" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="section-label">What&apos;s Included?</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0f2150] mt-2">
              Four Events. January to June 2027.
            </h2>
          </div>

          <div className="space-y-6">
            {events.map((e, i) => (
              <article
                key={e.number}
                className="card overflow-hidden grid grid-cols-1 md:grid-cols-[260px_1fr]"
              >
                <div className="relative w-full md:h-full" style={{ aspectRatio: "4 / 5", background: "#0f2150" }}>
                  {e.image && (
                    <Image
                      src={e.image}
                      alt={`${e.title} poster`}
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 100vw, 260px"
                    />
                  )}
                </div>

                <div className="p-6 sm:p-8 flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-heading text-4xl font-bold leading-none" style={{ color: "#c9a84c" }}>
                      {e.number}
                    </span>
                    <span className="h-px flex-1" style={{ background: "rgba(201,168,76,0.4)" }} aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-[#0f2150] leading-snug">{e.title}</h3>
                  {e.instructor && (
                    <p className="text-sm font-semibold mt-1" style={{ color: "#1b3a8a" }}>
                      {i === 0 ? "Wealth | Law | Tax" : `With ${e.instructor}`}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2 mt-4">
                    {e.date && (
                      <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-black" style={{ background: "#fbf3dd" }}>
                        <CalendarDays className="h-3.5 w-3.5" style={{ color: "#b08d2e" }} aria-hidden="true" />
                        {e.date}
                      </span>
                    )}
                    {e.time && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef2fb] px-3 py-1 text-xs font-medium text-[#0f2150]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {e.time}
                      </span>
                    )}
                    {e.format && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef2fb] px-3 py-1 text-xs font-medium text-[#0f2150]">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {e.format}
                      </span>
                    )}
                    {e.ce && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef2fb] px-3 py-1 text-xs font-medium text-[#0f2150]">
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        {e.ce}
                      </span>
                    )}
                  </div>

                  {e.summary && (
                    <p className="text-[15px] text-[#1a1a2e]/75 leading-relaxed mt-5">{e.summary}</p>
                  )}

                  {e.href && (
                    <Link
                      href={e.href}
                      className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1b3a8a] hover:text-[#0f2150] transition-colors"
                    >
                      View event details <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── A complete approach ── */}
      <section className="px-4 py-16 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="section-label">Why This Bundle</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0f2150] mt-2">
              A Complete Approach to Professional Growth
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PILLARS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card p-6">
                <div
                  className="h-12 w-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "linear-gradient(135deg, #0f2150, #1b3a8a)" }}
                >
                  <Icon className="h-6 w-6" style={{ color: "#c9a84c" }} aria-hidden="true" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[#0f2150] mb-1.5">{title}</h3>
                <p className="text-sm text-[#1a1a2e]/70 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Value + registration ── */}
      <section
        id="register"
        className="px-4 py-20 scroll-mt-20"
        style={{ background: "linear-gradient(135deg, #0f2150, #1b3a8a)" }}
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="section-label">Exceptional Value. Exclusive Savings.</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mt-2 mb-5 leading-tight">
              Four Educational Events.
              <span className="block" style={{ color: "#c9a84c" }}>One Smart Investment.</span>
            </h2>
            <ul className="space-y-3 text-white/80">
              <li className="flex gap-3">
                <Check className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "#c9a84c" }} aria-hidden="true" />
                Enjoy all four educational events for less than the individual price of the implant hands-on course alone.
              </li>
              <li className="flex gap-3">
                <Check className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "#c9a84c" }} aria-hidden="true" />
                Save over {SAVINGS_PCT}%: ${money(pkg.totalCAD)} instead of ${money(REGULAR)}.
              </li>
              <li className="flex gap-3">
                <Check className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "#c9a84c" }} aria-hidden="true" />
                This special bundle price is available only until December 31, 2026.
              </li>
            </ul>
            <p className="text-white/60 mt-6 italic">
              Don&apos;t just invest in your clinical skills. Invest in your practice, your leadership, and yourself.
            </p>
          </div>

          <div
            className="rounded-3xl bg-white p-7 sm:p-9 text-center"
            style={{ boxShadow: "0 30px 80px rgba(0,0,0,0.35)", border: "2px solid #c9a84c" }}
          >
            <div className="text-xs font-bold uppercase tracking-widest" style={{ color: "#b08d2e" }}>
              {expired ? "Offer ended December 31, 2026" : "Year-end price · ends Dec 31, 2026"}
            </div>
            <div className="mt-4 text-lg text-[#1a1a2e]/40 line-through">${money(REGULAR)} CAD</div>
            <div className="font-heading text-5xl font-bold text-[#0f2150] mt-1">
              ${money(pkg.totalCAD)} <span className="text-xl font-normal text-[#1a1a2e]/50">CAD</span>
            </div>
            <div className="text-sm text-[#1a1a2e]/55 mt-1">{TAX_SUFFIX}</div>

            <div className="mt-6 text-sm text-[#1a1a2e]/65 space-y-1.5 text-left">
              <div className="flex justify-between"><span>Bundle price</span><span>${money2(subtotal)}</span></div>
              <div className="flex justify-between"><span>{TAX_PERCENTAGE}% HST (added at checkout)</span><span>${money2(tax)}</span></div>
              <div className="flex justify-between font-semibold text-[#0f2150] pt-1.5 border-t border-[#1a1a2e]/10">
                <span>Total due at checkout</span><span>${money2(grandTotal)} CAD</span>
              </div>
            </div>

            <div className="mt-6">
              {expired ? (
                <p className="text-sm text-[#1a1a2e]/70">
                  This year-end offer has ended. Please contact us for current registration options.
                </p>
              ) : (
                <PackageRegisterButton slug={pkg.slug} priceCAD={pkg.totalCAD} enabled />
              )}
            </div>

            <div className="mt-6 pt-5 border-t border-[#1a1a2e]/10 flex flex-col sm:flex-row sm:justify-center gap-2 sm:gap-6 text-sm">
              <a href="tel:14373700122" className="inline-flex items-center justify-center gap-2 text-[#1a1a2e]/60 hover:text-[#1b3a8a]">
                <Phone className="h-4 w-4" style={{ color: "#c9a84c" }} />1.437.370.0122
              </a>
              <a href="mailto:admin@canadent.net" className="inline-flex items-center justify-center gap-2 text-[#1a1a2e]/60 hover:text-[#1b3a8a]">
                <Mail className="h-4 w-4" style={{ color: "#c9a84c" }} />admin@canadent.net
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="px-4 py-16" style={{ background: "#f5f7fb" }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="section-label">FAQ</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0f2150] mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            <details className="card p-5 sm:p-6 group" open>
              <summary className="font-heading text-lg font-bold text-[#0f2150] cursor-pointer list-none flex items-center justify-between">
                Which events are included?
                <ArrowRight className="h-4 w-4 text-[#c9a84c] group-open:rotate-90 transition-transform" aria-hidden="true" />
              </summary>
              <ul className="text-sm text-[#1a1a2e]/70 leading-relaxed mt-3 space-y-1">
                {events.map((e) => (
                  <li key={e.number}>
                    <strong>{e.number} · {e.title}</strong>
                    {e.date ? ` — ${e.date}` : ""}
                  </li>
                ))}
              </ul>
            </details>

            <details className="card p-5 sm:p-6 group">
              <summary className="font-heading text-lg font-bold text-[#0f2150] cursor-pointer list-none flex items-center justify-between">
                How much does the bundle cost?
                <ArrowRight className="h-4 w-4 text-[#c9a84c] group-open:rotate-90 transition-transform" aria-hidden="true" />
              </summary>
              <div className="text-sm text-[#1a1a2e]/70 leading-relaxed mt-3">
                <strong>${money(pkg.totalCAD)} CAD</strong> plus {TAX_PERCENTAGE}% HST (${money2(grandTotal)} CAD in
                total), instead of the regular ${money(REGULAR)} CAD. You pay once for all four events.
              </div>
            </details>

            <details className="card p-5 sm:p-6 group">
              <summary className="font-heading text-lg font-bold text-[#0f2150] cursor-pointer list-none flex items-center justify-between">
                How long is this price available?
                <ArrowRight className="h-4 w-4 text-[#c9a84c] group-open:rotate-90 transition-transform" aria-hidden="true" />
              </summary>
              <div className="text-sm text-[#1a1a2e]/70 leading-relaxed mt-3">
                The bundle price is available only until <strong>December 31, 2026</strong>.
              </div>
            </details>

            <details className="card p-5 sm:p-6 group">
              <summary className="font-heading text-lg font-bold text-[#0f2150] cursor-pointer list-none flex items-center justify-between">
                Who should I contact with questions?
                <ArrowRight className="h-4 w-4 text-[#c9a84c] group-open:rotate-90 transition-transform" aria-hidden="true" />
              </summary>
              <div className="text-sm text-[#1a1a2e]/70 leading-relaxed mt-3">
                Call <a href="tel:14373700122" className="underline" style={{ color: "#1b3a8a" }}>1.437.370.0122</a> or
                email <a href="mailto:admin@canadent.net" className="underline" style={{ color: "#1b3a8a" }}>admin@canadent.net</a>,
                Monday–Friday, 10:00 AM–4:00 PM ET.
              </div>
            </details>
          </div>

          <div className="text-center mt-10">
            <Link href="/courses" className="inline-flex items-center gap-2 text-sm font-medium text-[#1b3a8a] hover:text-[#0f2150] transition-colors">
              <ChevronLeft className="h-4 w-4" />
              Browse all CanaDent courses
            </Link>
          </div>

          {!totalsMatch && (
            <p className="mt-6 text-center text-xs" style={{ color: "#b91c1c" }} role="alert">
              Configuration error: course allocations (${money(allocationSum(pkg))}) do not sum to the
              package total (${money(pkg.totalCAD)}).
            </p>
          )}
        </div>
      </section>
    </>
  );
}
