import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, CalendarDays, Check, ChevronLeft, Clock, Mail, MapPin, Phone } from "lucide-react";
import { PackageRegisterButton } from "@/components/PackageRegisterButton";
import { elevateBundle2027, allocationSum } from "@/lib/package";
import { getCourse } from "@/lib/courses";
import { TAX_PERCENTAGE, TAX_SUFFIX, taxOn, totalWithTax } from "@/lib/tax";

const pkg = elevateBundle2027;
const REGULAR = pkg.regularCAD ?? pkg.totalCAD;
const SAVINGS = REGULAR - pkg.totalCAD;
const OG_IMAGE = "/course-financial-masterclass-2027-v6.jpg";
const CE_TOTAL = 11;

/** How each event is presented in this bundle (the bundle covers in-person orthodontics). */
const DETAILS: Record<
  string,
  { track: string; format: string; priceLabel: string; price: number; credentials?: string; highlight?: string }
> = {
  "where-should-canadian-dentists-invest-2027": {
    track: "Wealth / Tax / Law",
    format: "In Person · North York",
    priceLabel: "Individual price",
    price: 99,
  },
  "the-mindful-dental-leader": {
    track: "Well-Being / Leadership",
    format: "Live Online via Zoom",
    priceLabel: "Early bird",
    price: 149,
    credentials: "Dentist, positive psychologist & founder of Mind Ninja",
    highlight: "For the First Time in Canada",
  },
  "daily-unique-orthodontic-techniques": {
    track: "Clinical Excellence / Orthodontics",
    format: "In Person · North York",
    priceLabel: "Special price",
    price: 599,
    credentials: "DDS, D.Ortho, MSc.(D) | Orthodontist",
    highlight: "Harvard University Speaker (Two Occasions)",
  },
};

function money(n: number) {
  return n.toLocaleString("en-CA", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}
function money2(n: number) {
  return n.toLocaleString("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export const metadata: Metadata = {
  metadataBase: new URL("https://www.canadent.net"),
  title: "Elevate Your Dental Practice in 2027 | CANADENT Bundle",
  description: `Three CanaDent courses, January to March 2027 — practice finance, leadership and orthodontics — for $${money(pkg.totalCAD)} CAD (plus HST).`,
  alternates: { canonical: pkg.route },
  // Shared by direct link only: kept out of search results and site navigation.
  robots: { index: false, follow: false },
  openGraph: {
    title: "Elevate Your Dental Practice in 2027",
    description: `All 3 courses. One bundle. $${money(pkg.totalCAD)} CAD (regular $${money(REGULAR)}).`,
    url: pkg.route,
    type: "website",
    images: [{ url: OG_IMAGE, width: 1080, height: 1350, alt: "Elevate Your Dental Practice in 2027" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elevate Your Dental Practice in 2027",
    description: `Three 2027 courses for $${money(pkg.totalCAD)} CAD — save $${money(SAVINGS)}.`,
    images: [OG_IMAGE],
  },
};

export default function ElevateBundlePage() {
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
      details: c.slug ? DETAILS[c.slug] : undefined,
      ce: course?.ceCredits ?? null,
      // Poster width / height (Mindful poster is 3:4, the others 4:5).
      posterRatio: c.image?.includes("mindful-dental-leader") ? 3 / 4 : 4 / 5,
    };
  });

  return (
    <>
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
            <span className="text-white">Elevate Your Dental Practice in 2027</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 lg:gap-10 items-center">
            <div>
              <span
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold tracking-wider uppercase mb-6"
                style={{ background: "rgba(201,168,76,0.15)", color: "#e7cf8a", border: "1px solid rgba(201,168,76,0.45)" }}
              >
                <span className="pulse-dot" aria-hidden="true" />
                {pkg.eyebrow}
              </span>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-white leading-[1.08] mb-5">
                Elevate Your
                <span className="block" style={{ color: "#c9a84c" }}>Dental Practice in 2027</span>
              </h1>

              <p className="font-heading text-lg sm:text-xl text-white/90 font-semibold mb-4">
                Clinical excellence. Business growth. Professional well-being.
              </p>
              <p className="text-white/70 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
                All 3 courses. One bundle. January 17, February 21 and March 7, 2027, in Toronto and online, for a total
                of {CE_TOTAL} CE Credits.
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
              <p className="text-white/55 text-sm mb-8">
                {TAX_SUFFIX} · Three courses · {CE_TOTAL} CE Credits · One single payment
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a href="#register" className="btn-primary">Get the Bundle</a>
                <a href="#included" className="btn-outline-white">See What&apos;s Included</a>
              </div>
            </div>

            {/* Posters */}
            <div className="relative mx-auto w-full max-w-[660px] lg:mx-0 lg:max-w-none lg:w-[calc(100%_+_min(240px,max(0px,(100vw_-_1280px)_/_2_-_40px)))]">
              <div className="flex items-start gap-3 sm:gap-4">
                {events.map((e) => (
                  <div
                    key={e.number}
                    className="relative min-w-0 rounded-2xl overflow-hidden"
                    style={{
                      // Widths proportional to each poster's aspect ratio, so both share one height.
                      flex: `${e.posterRatio} 1 0%`,
                      background: "#0f2150",
                      boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
                      border: "1px solid rgba(255,255,255,0.12)",
                    }}
                  >
                    {e.image && (
                      <Image
                        src={e.image}
                        alt={`${e.title} poster`}
                        width={1080}
                        height={Math.round(1080 / e.posterRatio)}
                        priority
                        className="block w-full h-auto"
                        sizes="(max-width: 1024px) 33vw, 300px"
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

      {/* ── What's included ── */}
      <section id="included" className="px-4 py-16 scroll-mt-20" style={{ background: "#f5f7fb" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="section-label">What&apos;s Included?</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0f2150] mt-2">
              Three Courses. January to March 2027.
            </h2>
          </div>

          <div className="space-y-6">
            {events.map((e) => (
              <article key={e.number} className="card overflow-hidden grid grid-cols-1 md:grid-cols-[360px_1fr] lg:grid-cols-[480px_1fr] xl:grid-cols-[560px_1fr]">
                <div className="relative w-full" style={{ background: "#0f2150" }}>
                  {e.image && (
                    <Image
                      src={e.image}
                      alt={`${e.title} poster`}
                      width={1080}
                      height={1350}
                      className="block w-full h-auto"
                      sizes="(max-width: 768px) 100vw, 560px"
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
                  {e.details && (
                    <p className="text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: "#b08d2e" }}>
                      {e.details.track}
                    </p>
                  )}
                  <h3 className="font-heading text-2xl font-bold text-[#0f2150] leading-snug">{e.title}</h3>
                  {e.instructor && (
                    <p className="text-sm font-semibold mt-1" style={{ color: "#1b3a8a" }}>
                      With {e.instructor}
                    </p>
                  )}

                  {e.details?.credentials && (
                    <p className="text-sm text-[#1a1a2e]/60 mt-0.5">{e.details.credentials}</p>
                  )}
                  {e.details?.highlight && (
                    <p className="text-sm font-bold mt-1" style={{ color: "#b91c1c" }}>{e.details.highlight}</p>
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
                        {e.time} ET
                      </span>
                    )}
                    {e.details && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef2fb] px-3 py-1 text-xs font-medium text-[#0f2150]">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {e.details.format}
                      </span>
                    )}
                    {e.ce && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef2fb] px-3 py-1 text-xs font-medium text-[#0f2150]">
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        {e.ce}
                      </span>
                    )}
                  </div>

                  {e.summary && <p className="text-[15px] text-[#1a1a2e]/75 leading-relaxed mt-5">{e.summary}</p>}

                  {e.details && (
                    <p className="text-sm text-[#1a1a2e]/65 mt-4">
                      {e.details.priceLabel}:{" "}
                      <strong className="text-[#0f2150]">${money(e.details.price)} CAD</strong> {TAX_SUFFIX}
                    </p>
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

      {/* ── Value + registration ── */}
      <section
        id="register"
        className="px-4 py-20 scroll-mt-20"
        style={{ background: "linear-gradient(135deg, #0f2150, #1b3a8a)" }}
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="section-label">Bundle &amp; Save</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mt-2 mb-5 leading-tight">
              All 3 Courses.
              <span className="block" style={{ color: "#c9a84c" }}>One Bundle.</span>
            </h2>
            <ul className="space-y-3 text-white/80">
              <li className="flex gap-3">
                <Check className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "#c9a84c" }} aria-hidden="true" />
                All three courses for ${money(pkg.totalCAD)} instead of ${money(REGULAR)}: you save ${money(SAVINGS)}.
              </li>
              <li className="flex gap-3">
                <Check className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "#c9a84c" }} aria-hidden="true" />
                Jan 17 + Feb 21 + Mar 7, 2027: {CE_TOTAL} CE Credits in total.
              </li>
              <li className="flex gap-3">
                <Check className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "#c9a84c" }} aria-hidden="true" />
                In-person venue: 265 Rimrock Rd, Unit 204, North York, ON. The February 21 course is live on Zoom.
              </li>
            </ul>
          </div>

          <div
            className="rounded-3xl bg-white p-7 sm:p-9 text-center"
            style={{ boxShadow: "0 30px 80px rgba(0,0,0,0.35)", border: "2px solid #c9a84c" }}
          >
            <div className="text-xs font-bold uppercase tracking-widest" style={{ color: "#b08d2e" }}>
              Bundle price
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
              <PackageRegisterButton slug={pkg.slug} priceCAD={pkg.totalCAD} enabled />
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
                Which courses are included?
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
                total), instead of ${money(REGULAR)} CAD when bought individually. You pay once for all three courses.
              </div>
            </details>

            <details className="card p-5 sm:p-6 group">
              <summary className="font-heading text-lg font-bold text-[#0f2150] cursor-pointer list-none flex items-center justify-between">
                Can I register for just one course?
                <ArrowRight className="h-4 w-4 text-[#c9a84c] group-open:rotate-90 transition-transform" aria-hidden="true" />
              </summary>
              <div className="text-sm text-[#1a1a2e]/70 leading-relaxed mt-3">
                Yes. Register for any individual course from its own page, or for all three together here.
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
              Configuration error: course allocations (${money(allocationSum(pkg))}) do not sum to the package total
              (${money(pkg.totalCAD)}).
            </p>
          )}
        </div>
      </section>
    </>
  );
}
