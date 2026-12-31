// ── Course package definitions ──────────────────────────────────────────────
// Each package bundles continuing-education courses for one combined price.
// The allocations below are the SUPPLIED package prices for each bundle — they
// are intentionally different from (and do not change) the individual course
// prices in `courses.ts`.
//
// Like every course fee, package totals are stored TAX-EXCLUSIVE: Ontario HST
// (13%) is added on top at checkout. See `lib/tax.ts`.
//
// A package is purchasable only when every course is `confirmed`. The server
// action in `actions/package-checkout.ts` refuses to create a Stripe session
// while a package is incomplete, so a preview can never take a real payment.

export type PackageCourse = {
  /** Course slug in `courses.ts`, when this course is a real catalogue entry. */
  slug: string | null;
  title: string;
  instructor: string | null;
  /** Public banner/poster in /public, reused verbatim from the course page. */
  image: string | null;
  /** Concise summary derived from the existing course description. */
  summary: string | null;
  /** This course's allocation within the package, in CAD (tax-exclusive). */
  allocationCAD: number;
  /** Link to the original, unchanged course page. */
  href: string | null;
  /** Confirmed content vs. a development placeholder. */
  confirmed: boolean;
};

export type CoursePackage = {
  slug: string;
  route: string;
  title: string;
  eyebrow: string;
  /** Combined package price in CAD, tax-exclusive (HST added at checkout). */
  totalCAD: number;
  courses: PackageCourse[];
  /** Name shown on the Stripe checkout and receipts (defaults to "CanaDent N-Course Package"). */
  productName?: string;
  /** Regular (undiscounted) value in CAD, tax-exclusive, for "was" pricing. */
  regularCAD?: number;
  /** Last moment the bundle price applies (ISO). Checkout is refused afterwards. */
  offerEndsISO?: string;
};

// ── Shared course entries (reused across bundles) ───────────────────────────
const adhesiveCourse: PackageCourse = {
  slug: "advanced-adhesive-dentistry-master-blueprint",
  title: "Advanced Adhesive Dentistry: The Master Blueprint",
  instructor: "Dr. Amin Asadollahi",
  image: "/course-adhesive-dentistry-poster.jpeg",
  summary:
    "A foundational blueprint mapping the full landscape of modern adhesive, biomimetic, and minimally invasive restorative dentistry — covering advanced isolation, bonding chemistry, Immediate Dentin Sealing and Deep Margin Elevation, and polymerization-stress control.",
  allocationCAD: 300,
  href: "/courses/advanced-adhesive-dentistry-master-blueprint",
  confirmed: true,
};

const endodonticsCourse: PackageCourse = {
  slug: "overcoming-severe-curvatures-and-ledges-in-endodontics",
  title: "Overcoming Severe Curvatures and Ledges in Endodontics",
  instructor: "Dr. Kalantar Motamedi",
  image: "/course-overcoming-curvatures.jpeg",
  summary:
    "A practical, case-based lecture on managing some of the most challenging situations in endodontics — severely curved canals and ledged root canal systems — including hybrid and crown-down shaping and an innovative ledge-bypass method.",
  allocationCAD: 250,
  href: "/courses/overcoming-severe-curvatures-and-ledges-in-endodontics",
  confirmed: true,
};

// Clinical orthodontics course — part of the Four-Course Package only.
const orthodonticCourse: PackageCourse = {
  slug: "daily-unique-orthodontic-techniques",
  title: "Daily and Unique Orthodontic Techniques for Prosthodontics",
  instructor: "Dr. John C. Voudouris, DDS, D.Ortho, MSc.(D)",
  image: "/course-orthodontic-prosthodontics-2027-v2.jpg",
  summary:
    "A clinical blueprint for advanced clear-aligner therapy — covering evidence-based biomechanics, the JV Supercorrection Rx, digital treatment planning, and modern auxiliaries for predictable, efficient outcomes across complex orthodontic and interdisciplinary prosthodontic cases.",
  allocationCAD: 300,
  href: "/courses/daily-unique-orthodontic-techniques",
  confirmed: true,
};

// New-to-practice course — part of the Four-Course Package only.
const thingsIWishCourse: PackageCourse = {
  slug: "things-i-wish-someone-had-told-me-series-01",
  title: "Things I Wish Someone Had Told Me – Series 01",
  instructor: "Dr. Fatemeh Hosseinkhani",
  image: "/course-things-i-wish.jpeg",
  summary:
    "A practical guide for newly licensed and internationally trained dentists entering Canadian practice — how dental offices operate, associate agreements and compensation, patient and team communication, informed consent and record keeping, and financial planning for a sustainable career.",
  allocationCAD: 50,
  href: "/courses/things-i-wish-someone-had-told-me-series-01",
  confirmed: true,
};

// Practice-growth masterclass — part of the Complete Learning Package.
const fillEveryChairCourse: PackageCourse = {
  slug: "fill-every-chair",
  title: "Fill Every Chair: Dental Practice Growth Evening Masterclass",
  instructor: "Mona Vahab, MSc, MSc",
  image: "/course-fill-every-chair.jpeg",
  summary:
    "An evening masterclass for dentists and practice owners who want to better understand their practice data and turn those insights into practical action — uncovering the hidden revenue already sitting in your schedule, recall list, and front desk.",
  allocationCAD: 100,
  href: "/courses/fill-every-chair",
  confirmed: true,
};

// New-dentist financial session — part of the Complete Learning Package.
const financialStepsCourse: PackageCourse = {
  slug: "your-first-financial-steps-as-a-dentist",
  title: "Your First Financial Steps as a New Dentist",
  instructor: "Mohammad Hossein Mohammadi",
  image: "/course-financial-steps.png",
  summary:
    "A practical, insight-driven session focused on the real financial decisions dentists face in their first years entering practice as associates.",
  allocationCAD: 0,
  href: "/courses/your-first-financial-steps-as-a-dentist",
  confirmed: true,
};

// Surgical/periodontal course — part of the Complete Learning Package.
const postExtractionCourse: PackageCourse = {
  slug: "post-extraction-site-management",
  title: "Post-Extraction Site Management",
  instructor: "Clinical Periodontist & Biomaterials Specialist",
  image: "/course-post-extraction.jpeg",
  summary:
    "An evidence-based program on socket grafting and alveolar ridge preservation for implant site preparation — covering bone graft biomaterials, barrier membranes, guided bone regeneration, ridge augmentation, suturing, and complication management.",
  allocationCAD: 150,
  href: "/courses/post-extraction-site-management",
  confirmed: true,
};

// ── Complete Learning Package ───────────────────────────────────────────────
// Five confirmed courses bundled for one combined price of $800 CAD
// (tax-exclusive). Lives at /packages/five-course-package; the former
// /packages/complete-learning-package and /packages/three-course-package URLs
// permanently redirect here.
export const fiveCoursePackage: CoursePackage = {
  slug: "five-course-package",
  route: "/packages/five-course-package",
  title: "Five Courses. One Complete Learning Package.",
  eyebrow: "CanaDent Course Package",
  totalCAD: 800,
  courses: [
    adhesiveCourse,
    endodonticsCourse,
    postExtractionCourse,
    fillEveryChairCourse,
    financialStepsCourse,
  ],
};

// ── Four-Course Package ─────────────────────────────────────────────────────
// A separate, clinically focused bundle: Adhesive, Endodontics, Orthodontic
// Techniques, and "Things I Wish Someone Had Told Me – Series 01", for one
// combined price of $900 CAD (tax-exclusive). Every course is confirmed.
export const fourCoursePackage: CoursePackage = {
  slug: "four-course-package",
  route: "/packages/four-course-package",
  title: "Four Courses. One Complete Learning Package.",
  eyebrow: "CanaDent Course Package",
  totalCAD: 900,
  courses: [
    adhesiveCourse,
    endodonticsCourse,
    orthodonticCourse,
    thingsIWishCourse,
  ],
};

// ── CANADENT 2027 Professional Growth Bundle ────────────────────────────────
// Four first-half-2027 events for $1,999 CAD (tax-exclusive; regular $2,690),
// on sale only until Dec 31, 2026. Shared by direct link only — it is not linked
// from the site navigation, footer or course list.
export const growthBundle2027: CoursePackage = {
  slug: "professional-growth-bundle-2027",
  route: "/packages/professional-growth-bundle-2027",
  title: "The CANADENT 2027 Professional Growth Bundle",
  eyebrow: "Exclusive Year-End Offer",
  totalCAD: 1999,
  regularCAD: 2690,
  productName: "CANADENT 2027 Professional Growth Bundle",
  // 11:59 PM Toronto time on Dec 31, 2026.
  offerEndsISO: "2027-01-01T04:59:59Z",
  courses: [
    {
      slug: "where-should-canadian-dentists-invest-2027",
      title: "Building a Stronger Dental Practice",
      instructor: "Wealth | Law | Tax · Multidisciplinary panel",
      image: "/course-financial-masterclass-2027-v6.jpg",
      summary:
        "Discover how business consulting, financial planning, insurance, taxation, and legal strategies work together to build a stronger and more financially sustainable dental practice. Benefit from multidisciplinary expertise, real-world case analysis, and practical insights into everyday business decisions.",
      allocationCAD: 99,
      href: "/courses/where-should-canadian-dentists-invest-2027",
      confirmed: true,
    },
    {
      slug: "the-mindful-dental-leader",
      title: "The Mindful Dental Leader",
      instructor: "Dr. Mahrukh Khwaja",
      image: "/course-mindful-dental-leader-2027-v3.jpg",
      summary:
        "Discover evidence-based strategies to prevent burnout, manage professional stress, strengthen resilience, and create a healthier workplace culture. Learn how to protect your energy, your team, and your practice.",
      allocationCAD: 99,
      href: "/courses/the-mindful-dental-leader",
      confirmed: true,
    },
    {
      slug: "daily-unique-orthodontic-techniques",
      title: "Daily and Unique Orthodontic Techniques for Prosthodontics",
      instructor: "Dr. John C. Voudouris",
      image: "/course-orthodontic-prosthodontics-2027-v2.jpg",
      summary:
        "Explore advanced orthodontic techniques, aligner supercorrection, rapid Class II distalization, and practical clinical strategies to enhance treatment efficiency and predictability.",
      allocationCAD: 450,
      href: "/courses/daily-unique-orthodontic-techniques",
      confirmed: true,
    },
    {
      slug: "first-scan-to-final-implant-placement",
      title: "Immediate Implant Placement in the Esthetic Zone",
      instructor: "Dr. Mehdi Adibrad · Hands-On Course",
      image: "/course-implant-adibrad-june-2027-v4.jpg",
      summary:
        "Take your implant dentistry skills to the next level through a full day of practical, hands-on training in immediate implant placement in the esthetic zone.",
      allocationCAD: 1351,
      href: "/courses/first-scan-to-final-implant-placement",
      confirmed: true,
    },
  ],
};

// ── CANADENT 2027 Practice & Leadership Bundle ──────────────────────────────
// Two early-2027 events for $199 CAD (tax-exclusive; shown against a regular
// $240). Shared by direct link only — not linked from navigation, footer or the
// course list, and kept out of search results (noindex).
export const practiceLeadershipBundle2027: CoursePackage = {
  slug: "practice-leadership-bundle-2027",
  route: "/packages/practice-leadership-bundle-2027",
  title: "The CANADENT 2027 Practice & Leadership Bundle",
  eyebrow: "Exclusive Bundle Offer",
  totalCAD: 199,
  regularCAD: 240,
  productName: "CANADENT 2027 Practice & Leadership Bundle",
  courses: [
    {
      slug: "where-should-canadian-dentists-invest-2027",
      title: "Building a Stronger Dental Practice",
      instructor: "Wealth | Law | Tax · Multidisciplinary panel",
      image: "/course-financial-masterclass-2027-v6.jpg",
      summary:
        "Discover how business consulting, financial planning, insurance, taxation, and legal strategies work together to build a stronger and more financially sustainable dental practice. Benefit from multidisciplinary expertise, real-world case analysis, and practical insights into everyday business decisions.",
      allocationCAD: 80,
      href: "/courses/where-should-canadian-dentists-invest-2027",
      confirmed: true,
    },
    {
      slug: "the-mindful-dental-leader",
      title: "The Mindful Dental Leader",
      instructor: "Dr. Mahrukh Khwaja",
      image: "/course-mindful-dental-leader-2027-v3.jpg",
      summary:
        "Discover evidence-based strategies to prevent burnout, manage professional stress, strengthen resilience, and create a healthier workplace culture. Learn how to protect your energy, your team, and your practice.",
      allocationCAD: 119,
      href: "/courses/the-mindful-dental-leader",
      confirmed: true,
    },
  ],
};

// ── Elevate Your Dental Practice in 2027 (three-course bundle) ──────────────
// Three January–March 2027 events for $749 CAD (tax-exclusive; $847 bought
// individually: $99 + $149 + $599 in-person). Shared by direct link only, like
// the other 2027 bundles.
export const elevateBundle2027: CoursePackage = {
  slug: "elevate-your-dental-practice-2027",
  route: "/packages/elevate-your-dental-practice-2027",
  title: "Elevate Your Dental Practice in 2027",
  eyebrow: "Bundle & Save",
  totalCAD: 749,
  regularCAD: 847,
  productName: "CANADENT Elevate Your Dental Practice in 2027 Bundle",
  courses: [
    {
      slug: "where-should-canadian-dentists-invest-2027",
      title: "Building a Stronger Dental Practice",
      instructor:
        "Fahimeh Sarvestani (Finance), Hesam Khasseh (Finance), Keivan Moghtaderizadeh (Business), Azadeh Zahiri (Accounting) & Vahid Yeganeh (Law)",
      image: "/course-financial-masterclass-2027-v6.jpg",
      summary:
        "Investment, tax planning, legal strategies and practice profitability for Canadian dentists.",
      allocationCAD: 88,
      href: "/courses/where-should-canadian-dentists-invest-2027",
      confirmed: true,
    },
    {
      slug: "the-mindful-dental-leader",
      title: "The Mindful Dental Leader",
      instructor: "Dr. Mahrukh Khwaja",
      image: "/course-mindful-dental-leader-2027-v3.jpg",
      summary: "Recognize burnout, manage stress and build a more resilient dental team.",
      allocationCAD: 132,
      href: "/courses/the-mindful-dental-leader",
      confirmed: true,
    },
    {
      slug: "daily-unique-orthodontic-techniques",
      title: "Daily and Unique Orthodontic Techniques for Prosthodontics",
      instructor: "Dr. John C. Voudouris",
      image: "/course-orthodontic-prosthodontics-2027-v2.jpg",
      summary: "Clear aligner biomechanics, digital planning and practical demonstrations.",
      allocationCAD: 529,
      href: "/courses/daily-unique-orthodontic-techniques",
      confirmed: true,
    },
  ],
};

/** True once a time-limited bundle's offer has ended. */
export function isOfferExpired(pkg: CoursePackage, now: Date = new Date()): boolean {
  return Boolean(pkg.offerEndsISO && now.getTime() > Date.parse(pkg.offerEndsISO));
}

/** Every bundle, keyed for lookup by the checkout action and pages. */
export const coursePackages: CoursePackage[] = [
  fiveCoursePackage,
  fourCoursePackage,
  growthBundle2027,
  practiceLeadershipBundle2027,
  elevateBundle2027,
];

/** Find a bundle by its slug (used by the server checkout action). */
export function getPackage(slug: string): CoursePackage | undefined {
  return coursePackages.find((p) => p.slug === slug);
}

/** Sum of the per-course allocations — must equal totalCAD. */
export function allocationSum(pkg: CoursePackage): number {
  return pkg.courses.reduce((sum, c) => sum + c.allocationCAD, 0);
}

/** True only when every course is confirmed (no placeholders remain). */
export function isPackageComplete(pkg: CoursePackage): boolean {
  return pkg.courses.every((c) => c.confirmed);
}
