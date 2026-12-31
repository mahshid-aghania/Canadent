export type Course = {
  slug: string;
  title: string;
  /** Short label for the gold announcement bar; falls back to the title. */
  navLabel?: string;
  subtitle?: string;
  instructor: string;
  price: number | null;
  originalPrice?: number;
  isFree?: boolean;
  date: string;
  time?: string;
  duration?: string;
  location: string;
  /** Optional Google Maps link for the venue; when set, the location becomes clickable. */
  mapUrl?: string;
  ceCredits?: string;
  status: "sold-out" | "available" | "upcoming";
  category: string;
  format?: string;
  image?: string;
  /** Poster shape as a CSS aspect-ratio, for posters that are not the usual 4:5. */
  imageRatio?: "9 / 16" | "3 / 4";
  posterImage?: string;
  instructorPhoto?: string;
  /**
   * External registration URL. When set, the course is registered off-site
   * (e.g. a Constant Contact landing page) rather than through Stripe: the
   * poster becomes a link to this URL and the sidebar shows an external
   * "Register" button instead of the in-app RegistrationPanel.
   */
  externalUrl?: string;
  /**
   * Hidden from the course listings (/courses, homepage, announcement bar) but
   * the detail page stays live for anyone with the direct link.
   */
  unlisted?: boolean;
  /**
   * Shown on the course listings as "Upcoming" but not clickable (no course
   * page link, not in the "Now enrolling" bar) until details are ready.
   */
  comingSoon?: boolean;
  description: string;
  /**
   * Optional full page content (HTML). When set, the course page shows this
   * instead of the generated About / Audience / Outcomes / Roadmap / Instructor sections.
   */
  bodyHtml?: string;
  highlights?: string[];
  schedule?: { day: string; topic: string }[];
  priceOptions?: { label: string; price: number; originalPrice?: number }[];
  seatsRemaining?: number;
  earlyBirdDeadline?: string;
  // ── Optional "premium journey" content. Present only on enhanced courses;
  //    every section that reads these renders conditionally, so courses that
  //    omit them keep the original simpler layout. ──
  outcomeIntro?: string;
  audience?: string[];
  modules?: { title: string; detail: string }[];
  instructorTitle?: string;
  instructorBio?: string;
  /** Descriptive copy for each attendance option, matched to priceOptions by label. */
  attendanceModes?: {
    label: string;
    kind: "online" | "in-person";
    summary: string;
    location?: string;
    includes: string[];
    access: string;
  }[];
  /** Fixed UTC timestamps for "Add to Calendar" — only set when the date/time is confirmed. */
  calendar?: { startUtc: string; endUtc: string; timezone: string };
};

export const courses: Course[] = [
  {
    slug: "things-i-wish-someone-had-told-me-series-02",
    title: "Things I Wish Someone Had Told Me – Series 02",
    subtitle: "A New Dentist's Guide to the Real World",
    instructor: "Dr. Fatemeh Hosseinkhani",
    price: 50,
    priceOptions: [
      { label: "Online Attendance", price: 50 },
      { label: "In-Person Attendance", price: 50 },
    ],
    date: "Friday, April 16, 2027",
    time: "3:00 PM – 6:00 PM",
    duration: "3 hours",
    location: "Hybrid — Online + In-Person (265 Rimrock Rd, North York, ON)",
    ceCredits: "2 CE Credits",
    status: "available",
    category: "Practice Management",
    format: "Hybrid (In-Person / Online)",
    image: "/course-things-i-wish-series-02-v3.jpg",
    imageRatio: "9 / 16",
    description:
      "Starting a dental career in Canada involves much more than clinical knowledge. New dentists must learn how dental offices operate, how associates are compensated, how to communicate with patients and team members, and how to manage the professional and financial responsibilities that come with practice.\n\nDesigned for newly licensed dentists and internationally trained dentists entering Canadian practice, this practical course provides an overview of the real-world situations dentists commonly encounter during the early stages of their careers. Dr. Fatemeh Hosseinkhani draws on her experience as an associate dentist, practice owner, educator, and internationally trained dentist to share lessons that are rarely covered in dental school or licensing preparation programs.\n\nParticipants will explore the structure of dental practice in Ontario, the responsibilities of different team members, associate agreements, office culture, insurance and billing, patient communication, informed consent, record keeping, referrals, and professional boundaries. The course also addresses how to recognize the right workplace, respond to difficult situations, manage mistakes and complications, and protect personal well-being.\n\nThe session concludes with practical guidance on financial planning, taxes, insurance, debt management, disability protection, and sustainable career development. Real examples and common workplace scenarios will help participants enter practice with clearer expectations and greater confidence.",
    highlights: [
      "Understand how dental practices operate and how responsibilities are divided among dentists, hygienists, dental assistants, administrators, and treatment coordinators.",
      "Evaluate potential associate positions by considering office culture, clinical systems, scheduling expectations, safety procedures, compensation, and workplace conditions.",
      "Understand common associate compensation arrangements, including billings, collections, assignment and non-assignment practices, and professional expenses.",
      "Communicate more effectively with patients, dental assistants, hygienists, reception staff, office managers, and practice owners.",
      "Explain treatment options, costs, risks, and expectations in clear, patient-friendly language.",
      "Apply the basic principles of informed consent, confidentiality, professional boundaries, and accurate record keeping.",
      "Recognize when to decline treatment, seek support, consult a mentor, or refer a patient to another provider.",
      "Respond professionally to complaints, clinical complications, workplace conflict, and difficult conversations.",
      "Identify key considerations in associate agreements, including termination clauses, payment holdbacks, non-solicitation terms, and restrictive covenants.",
      "Plan for taxes, professional fees, insurance, debt repayment, income interruptions, and long-term financial security.",
      "Develop healthier strategies for managing workload, stress, physical demands, and burnout.",
    ],
    outcomeIntro:
      "Designed for newly licensed and internationally trained dentists entering Canadian practice, this practical session covers the real-world lessons rarely taught in dental school. By the end of the course you will be able to:",
    audience: [
      "Newly licensed dentists beginning clinical practice in Canada",
      "Internationally trained dentists transitioning into the Canadian dental system",
      "Dental students and candidates approaching the final stages of licensing",
      "Associate dentists seeking a clearer understanding of workplace expectations",
      "Dentists planning their first major career move or associate agreement",
    ],
    modules: [
      {
        title: "The Canadian Dental Practice Environment",
        detail:
          "The roles of the RCDSO, ODA, and other professional organizations; the structure of private dental practices and dental service organizations; the responsibilities of associates, owners, hygienists, assistants, and administrative staff; and regulatory certificates, office protocols, and professional obligations.",
      },
      {
        title: "Finding the Right Associate Position",
        detail:
          "Small practices, group practices, and dental service organizations; rural opportunities versus the Greater Toronto Area; office culture, staff turnover, cleanliness, scheduling, and clinical systems; questions to ask before accepting a position; and the signs of a supportive, professionally managed workplace.",
      },
      {
        title: "Working as Part of the Dental Team",
        detail:
          "Communicating with reception staff, assistants, hygienists, and practice owners; setting clear expectations for scheduling and clinical support; respecting working hours, breaks, responsibilities, and workplace boundaries; and building strong relationships within a multicultural dental team.",
      },
      {
        title: "Patient Communication and Professionalism",
        detail:
          "Understanding patient expectations in Canadian dental practice; discussing prevention, treatment options, insurance, and out-of-pocket costs; using clear language without unnecessary clinical terminology; confidentiality, cultural awareness, and professional boundaries; and managing unrealistic expectations and inappropriate requests.",
      },
      {
        title: "Clinical Decision-Making and Risk Management",
        detail:
          "Understanding personal clinical limits; knowing when to say no or refer; informed consent and documentation; record-keeping fundamentals; managing complications and mistakes; responding to complaints and challenging patient interactions; and maintaining respectful relationships with colleagues and specialists.",
      },
      {
        title: "Career and Financial Planning",
        detail:
          "Associate income and common compensation models; taxes, professional fees, and business expenses; emergency savings and income protection; disability and life insurance considerations; debt repayment, investing, and long-term planning; and preventing burnout to build a sustainable career.",
      },
    ],
    instructorTitle: "Dentist · Educator · Practice Owner",
    instructorBio:
      "Dr. Fatemeh Hosseinkhani graduated in dentistry from Tehran University of Medical Sciences in 2014. After moving to Canada, she successfully completed the NDEB equivalency process and board examinations in 2018. She subsequently entered the University of Toronto's International Dentist Advanced Placement Program before choosing to continue her career in clinical practice.\n\nDr. Hosseinkhani has worked as an associate dentist in several practices, including offices in downtown Toronto and Yellowknife. In 2021, she opened her own dental practice and developed it from the ground up.\n\nTeaching has remained an important part of her professional career. She has taught ACS and AFK preparation courses and served as an instructor with the University of Toronto's IDAPP prosthodontics team for four years. Her combined experience as an internationally trained dentist, associate, educator, and practice owner gives her a practical understanding of the challenges dentists face when entering the Canadian workplace.",
    attendanceModes: [
      {
        label: "Online Attendance",
        kind: "online",
        summary: "Join the full live session remotely from anywhere in Canada.",
        includes: [
          "Live online access to the full 3-hour session",
          "2 CE Credits",
        ],
        access:
          "Your joining link and access details are emailed to you before the course date.",
      },
      {
        label: "In-Person Attendance",
        kind: "in-person",
        summary: "Attend on-site with the instructor at our North York facility.",
        location: "265 Rimrock Road, North York, Ontario",
        includes: [
          "On-site attendance with the instructor",
          "2 CE Credits",
        ],
        access: "Please plan to arrive 15 minutes early to check in.",
      },
    ],
    calendar: {
      startUtc: "2027-04-16T19:00:00Z",
      endUtc: "2027-04-16T22:00:00Z",
      timezone: "America/Toronto",
    },
  },
  {
    slug: "first-scan-to-final-implant-placement",
    comingSoon: true,
    title: "Immediate Implant Placement in the Esthetic Zone",
    navLabel: "Immediate Implant Placement (Hands-On)",
    subtitle: "Hands-On Course with Dr. Mehdi Adibrad",
    instructor: "Dr. Mehdi Adibrad",
    price: null,
    date: "Sunday, June 20, 2027",
    time: "9:30 AM – 5:30 PM",
    duration: "8 hours",
    location: "CanaDent Education Center, 265 Rimrock Road, North York, ON",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=265+Rimrock+Road+North+York+ON",
    ceCredits: "7 CE Credits",
    status: "upcoming",
    category: "Implant Dentistry",
    format: "Hands-On",
    image: "/course-implant-adibrad-june-2027-v4.jpg",
    instructorTitle:
      "Dental Surgeon · Practice limited to periodontics and implant dentistry",
    instructorBio:
      "Dr. Mehdi Adibrad is a dental surgeon whose practice is limited to periodontics and implant dentistry. He holds a Master of Science in Periodontics and Implantology.",
    description:
      "Immediate Implant Placement in the Esthetic Zone is a full-day, hands-on course with Dr. Mehdi Adibrad, a dental surgeon whose practice is limited to periodontics and implant dentistry.\n\nImmediate implant placement in the esthetic zone can shorten treatment time and help preserve the surrounding tissues, but it also carries specific risks that dentists should understand before recommending or performing it. This in-person training at CanaDent Education Center in North York gives participants hands-on practice with the procedure.\n\nSunday, June 20, 2027 · 9:30 AM – 5:30 PM · 7 CE Credits.\n\nThe registration fee will be announced soon.",
    calendar: {
      startUtc: "2027-06-20T13:30:00Z",
      endUtc: "2027-06-20T21:30:00Z",
      timezone: "America/Toronto",
    },
  },
  {
    slug: "the-mindful-dental-leader",
    title: "The Mindful Dental Leader",
    navLabel: "The Mindful Dental Leader",
    subtitle: "Practical strategies to protect your team, your energy, and your practice",
    instructor: "Dr. Mahrukh Khwaja",
    price: 149,
    originalPrice: 200,
    priceOptions: [{ label: "Online Attendance", price: 149, originalPrice: 200 }],
    date: "Sunday, February 21, 2027",
    time: "11:00 AM – 12:30 PM",
    duration: "90 minutes",
    location: "Live online webinar via Zoom",
    ceCredits: "2 CE Credits",
    status: "upcoming",
    category: "Practice Management",
    format: "Live Online Webinar",
    image: "/course-mindful-dental-leader-2027-v3.jpg",
    imageRatio: "3 / 4",
    description:
      "Whether you own a practice or work as an associate, the clinical and emotional demands of dentistry can make it hard to switch off at the end of the day. Dr. Mahrukh Khwaja draws on positive psychology, neuroscience, and mindfulness to help you recognize early signs of burnout, manage daily pressures, and support your dental team. You’ll learn brief mindfulness and self-compassion practices to use between patients, after a difficult appointment, or as you transition home.",
    bodyHtml: `
<p>Live CANADENT webinar with Dr. Mahrukh Khwaja</p>
<h2>Course Overview</h2>
<p>Whether you own a practice or work as an associate, the clinical and emotional demands of dentistry can make it hard to switch off at the end of the day. Dr. Mahrukh Khwaja draws on positive psychology, neuroscience, and mindfulness to help you recognize early signs of burnout, manage daily pressures, and support your dental team. You’ll learn brief mindfulness and self-compassion practices to use between patients, after a difficult appointment, or as you transition home.</p>
<h2>Course Details</h2>
<p><strong>Date</strong></p>
<p>Sunday, February 21, 2027</p>
<p><strong>Time</strong></p>
<p>11:00 AM–12:30 PM ET (90 minutes)</p>
<p><strong>Format</strong></p>
<p>Live online webinar via Zoom</p>
<p><strong>Early-bird registration</strong></p>
<p>CAD $149</p>
<p><strong>Regular registration</strong></p>
<p>CAD $200</p>
<p><strong>Who should attend</strong></p>
<p>Practice owners, associate dentists, and dental team members</p>
<h2>Learning Objectives</h2>
<ul>
  <li>Explain the mental health continuum and use it to reflect on your own well-being.</li>
  <li>Recognize early signs of burnout in yourself and your colleagues.</li>
  <li>Identify protective factors that help build resilience in dental practice.</li>
  <li>Apply brief mindfulness and self-compassion exercises during and after work.</li>
  <li>Choose practical ways to support colleagues and build a healthier workplace culture.</li>
</ul>
<h2>Meet Your Instructor</h2>
<p><strong>Dr. Mahrukh Khwaja</strong> is a dentist, positive psychologist, accredited mindfulness teacher, and founder of Mind Ninja. She draws on her clinical experience to develop well-being training for dental professionals and has delivered programs for King’s College London and the British Dental Association. She created the <em>Mind Flossing Toolkit</em> and wrote <em>Resilience and Well-being for Dental Professionals</em>, published by Wiley-Blackwell.</p>
<p>Mind Ninja presenter bio and General Dental Council speaker profile</p>
`,
    calendar: {
      startUtc: "2027-02-21T16:00:00Z",
      endUtc: "2027-02-21T17:30:00Z",
      timezone: "America/Toronto",
    },
  },
  {
    slug: "where-should-canadian-dentists-invest-2027",
    title: "Building a Stronger Dental Practice",
    navLabel: "Financial Masterclass 2027",
    subtitle: "Wealth | Law | Tax — Where Professional Expertise Meets Prosperity",
    instructor: "Fahimeh Sarvestani, Hesam Khasseh, Azadeh Zahiri, Keivan Moghtaderizadeh & Vahid Yeganeh",
    price: 99,
    priceOptions: [{ label: "In-Person Attendance", price: 99 }],
    date: "Sunday, January 17, 2027",
    time: "11:00 AM – 2:00 PM",
    duration: "3 hours",
    location: "ConfiDentist Conference Hall, 265 Rimrock Road, Unit 204, North York, ON, Canada",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=265+Rimrock+Road+Unit+204+North+York+ON",
    ceCredits: "3 CE Credits",
    status: "upcoming",
    category: "Practice Management",
    format: "In Person",
    image: "/course-financial-masterclass-2027-v6.jpg",
    instructorTitle: "Financial, Accounting, Tax & Legal Professionals",
    instructorBio:
      "Fahimeh Sarvestani, Financial Agency Owner (Experior Financial Group); Hesam Khasseh, Senior Financial Associate (Experior Financial Group); Keivan Moghtaderizadeh, Business Developer; Azadeh Zahiri, Corporate Accountant; Vahid Yeganeh, Business Lawyer.",
    description:
      "Clinical excellence is only one part of a successful dental career. This multidisciplinary masterclass brings together financial, accounting and legal professionals to help Canadian dentists make informed decisions about their practice, income and long-term wealth. Explore corporate investment opportunities, practice profitability, tax-efficient planning, financing and the legal relationships that support sustainable business growth.\n\nBeyond the course: participants interested in further financial guidance will have the opportunity to connect with financial professionals for personalized consultations tailored to their individual needs, investment objectives and business growth plans.\n\nThe course is delivered in English, in person. Organized by CANADENT and sponsored by Experior Financial Group Inc.\n\nThis course is intended for educational purposes and does not constitute individualized financial, investment, tax or legal advice.",
    bodyHtml: `
<h2>Course Overview</h2>
<p>Clinical excellence is only one part of a successful dental career. This multidisciplinary masterclass brings together financial, accounting and legal professionals to help Canadian dentists make informed decisions about their practice, income and long-term wealth. Explore corporate investment opportunities, practice profitability, tax-efficient planning, financing and the legal relationships that support sustainable business growth.</p>
<h2>Course Details</h2>
<p><strong>Date: </strong>Sunday, January 17, 2027</p>
<p><strong>Time: </strong>11:00 AM – 2:00 PM (ET)</p>
<p><strong>Duration: </strong>3 hours</p>
<p><strong>CE credits: </strong>3</p>
<p><strong>Format: </strong>In person</p>
<p><strong>Venue: </strong>ConfiDentist Conference Hall</p>
<p><strong>Address: </strong>265 Rimrock Road, Unit 204, North York, ON, Canada</p>
<p><strong>Language: </strong>English</p>
<p><strong>Registration fee: </strong>$99</p>
<h2>Who Should Attend?</h2>
<ul>
  <li>Licensed and incorporated dentists practicing in Canada</li>
  <li>Associate dentists planning to establish their own practice</li>
  <li>Practice owners seeking greater profitability or considering acquisition or expansion</li>
  <li>Dentists seeking long-term wealth and financial independence</li>
</ul>
<h2>Course Outline</h2>
<h3>01 | Build Smart: The Right Financial Structure</h3>
<p>Establish a sound financial and legal foundation for your dental career and practice.</p>
<ul>
  <li>Explore investment opportunities through a dental corporation and the use of retained corporate earnings.</li>
  <li>Evaluate personal and corporate investment opportunities in relation to financial goals.</li>
  <li>Understand financing options for practice acquisition and expansion, including the risks associated with growth.</li>
  <li>Legal considerations for co-owners: bringing in a new partner, agreeing on major decisions, and planning for disagreements or a buyout.</li>
</ul>
<h3>02 | Earn More: Maximize Your Practice Profitability</h3>
<p>Improve business performance while managing the professional relationships that support a successful practice.</p>
<ul>
  <li>Identify opportunities to improve overall business profitability and cash flow.</li>
  <li>Evaluate the financial implications of practice acquisition and expansion.</li>
  <li>Relationships with your team: establish clear employment and associate agreements, address performance concerns, and manage departures.</li>
  <li>Relationships with your patients: obtain and document informed consent, maintain clinical records, and respond to civil claims and complaints to the Royal College of Dental Surgeons of Ontario (RCDSO).</li>
</ul>
<h3>03 | Keep More: Smart Tax Strategies &amp; Cost Optimization</h3>
<p>Explore ways to manage expenses, protect income and support long-term financial goals.</p>
<ul>
  <li>Understand the financial implications of business expenses and explore tax-efficient financial strategies.</li>
  <li>Identify opportunities to optimize operational costs.</li>
  <li>Explore effective business debt and loan management strategies.</li>
  <li>Develop personal and corporate wealth-building strategies and improve long-term financial planning.</li>
</ul>
<h2>Learning Objectives</h2>
<p>By the end of the course, participants will be better equipped to:</p>
<ul>
  <li>Identify relevant personal and corporate investment opportunities.</li>
  <li>Make informed financial decisions and evaluate financing and growth risks.</li>
  <li>Identify opportunities to improve practice profitability, cash flow and operational costs.</li>
  <li>Recognize tax-efficient planning considerations and manage financial commitments more effectively.</li>
  <li>Recognize key legal considerations involving employees, associates, patients and co-owners.</li>
  <li>Develop a clearer financial strategy for 2027 and beyond.</li>
</ul>
<h2>Meet Your Speakers</h2>
<p><strong>Fahimeh Sarvestani</strong>  |  Financial Agency Owner, Experior Financial Group</p>
<p><strong>Hesam Khasseh</strong>  |  Senior Financial Associate, Experior Financial Group</p>
<p><strong>Keivan Moghtaderizadeh</strong>  |  Business Developer</p>
<p><strong>Azadeh Zahiri</strong>  |  Corporate Accountant</p>
<p><strong>Vahid Yeganeh</strong>  |  Business Lawyer</p>
<h2>Beyond the Course</h2>
<p>Participants interested in further financial guidance will have the opportunity to connect with financial professionals for personalized consultations tailored to their individual needs, investment objectives and business growth plans.</p>
`,
    outcomeIntro:
      "By the end of the course, participants will be better equipped to:",
    highlights: [
      "Identify relevant personal and corporate investment opportunities.",
      "Make informed financial decisions and evaluate financing and growth risks.",
      "Identify opportunities to improve practice profitability, cash flow and operational costs.",
      "Recognize tax-efficient planning considerations and manage financial commitments more effectively.",
      "Recognize key legal considerations involving employees, associates, patients and co-owners.",
      "Develop a clearer financial strategy for 2027 and beyond.",
    ],
    audience: [
      "Licensed and incorporated dentists practicing in Canada",
      "Associate dentists planning to establish their own practice",
      "Practice owners seeking greater profitability or considering acquisition or expansion",
      "Dentists seeking long-term wealth and financial independence",
    ],
    modules: [
      {
        title: "01 | Build Smart: The Right Financial Structure",
        detail:
          "Establish a sound financial and legal foundation for your dental career and practice. Explore investment opportunities through a dental corporation and the use of retained corporate earnings. Evaluate personal and corporate investment opportunities in relation to financial goals. Understand financing options for practice acquisition and expansion, including the risks associated with growth. Legal considerations for co-owners: bringing in a new partner, agreeing on major decisions, and planning for disagreements or a buyout.",
      },
      {
        title: "02 | Earn More: Maximize Your Practice Profitability",
        detail:
          "Improve business performance while managing the professional relationships that support a successful practice. Identify opportunities to improve overall business profitability and cash flow. Evaluate the financial implications of practice acquisition and expansion. Relationships with your team: establish clear employment and associate agreements, address performance concerns, and manage departures. Relationships with your patients: obtain and document informed consent, maintain clinical records, and respond to civil claims and complaints to the Royal College of Dental Surgeons of Ontario (RCDSO).",
      },
      {
        title: "03 | Keep More: Smart Tax Strategies & Cost Optimization",
        detail:
          "Explore ways to manage expenses, protect income and support long-term financial goals. Understand the financial implications of business expenses and explore tax-efficient financial strategies. Identify opportunities to optimize operational costs. Explore effective business debt and loan management strategies. Develop personal and corporate wealth-building strategies and improve long-term financial planning.",
      },
    ],
    calendar: {
      startUtc: "2027-01-17T16:00:00Z",
      endUtc: "2027-01-17T19:00:00Z",
      timezone: "America/Toronto",
    },
  },
  {
    slug: "immediate-implant-placement-esthetic-zone",
    title: "Immediate Implant Placement in the Esthetic Zone",
    navLabel: "Immediate Implant Placement",
    subtitle: "10 Essential Considerations for General Dentists",
    instructor: "Dr. Mehdi Adibrad",
    price: 0,
    isFree: true,
    date: "Sunday, December 13, 2026",
    time: "11:00 AM – 12:30 PM",
    duration: "1.5 hours",
    location: "Webinar via Zoom",
    ceCredits: "2 CE Credits",
    status: "available",
    category: "Implant Dentistry",
    format: "Online Webinar",
    image: "/course-immediate-implant-adibrad-v2.jpeg",
    posterImage: "/course-immediate-implant-adibrad-v2.jpeg",
    externalUrl:
      "https://lp.constantcontactpages.com/sl/TXTUYV2/NewlyGraduatedDentists",
    instructorTitle:
      "Dental Surgeon · Practice limited to periodontics and implant dentistry",
    instructorBio:
      "Dr. Mehdi Adibrad is a dental surgeon whose practice is limited to periodontics and implant dentistry. He holds a Master of Science in Periodontics and Implantology and treats periodontal and implant cases, including implant therapy in the esthetic zone.",
    description:
      "Immediate implant placement in the esthetic zone can shorten treatment time and help preserve the surrounding tissues, but it also carries specific risks that general dentists should understand before recommending or performing it. In this free 90-minute webinar, Dr. Mehdi Adibrad reviews ten essential considerations — spanning case selection, the condition of the extraction socket, soft-tissue management, provisionalization, and knowing when to refer — so general dentists can make informed decisions in everyday practice.\n\nThe session is presented by CanaDent and is delivered live via Zoom. Participants earn 2 CE Credits.\n\nRegistration is free and handled through our registration page — click the poster or the Register button to sign up.",
  },
  {
    slug: "fill-every-chair",
    title: "Fill Every Chair: Dental Practice Growth Evening Masterclass",
    subtitle: "The hidden revenue already sitting in your schedule, your recall list, and your front desk.",
    instructor: "Mona Vahab, MSc, MSc",
    price: 399,
    date: "Tuesday, November 24, 2026",
    time: "6:00 PM – 9:00 PM",
    duration: "3 hours",
    location: "Hilton Toronto/Markham Suites Conference Centre & Spa, Markham, ON",
    mapUrl: "https://www.google.com/maps/place/Hilton+Toronto%2FMarkham+Suites+Conference+Centre+%26+Spa/@43.8543126,-79.3352124,17z/data=!3m1!4b1!4m9!3m8!1s0x89d4d45793893775:0xaf557b4f59971e83!5m2!4m1!1i2!8m2!3d43.8543126!4d-79.3352124",
    ceCredits: "2 CE Credits",
    status: "available",
    category: "Practice Management",
    format: "In-Person Evening Masterclass",
    image: "/course-fill-every-chair.jpeg",
    description:
      "A full schedule does not always mean your practice is reaching its potential. Patients fall out of recall, calls go unanswered, and production opportunities can slip away unnoticed.\n\nFill Every Chair is a three-hour evening masterclass for dentists and practice owners who want to better understand their practice data and turn those insights into practical action. Based on insights from 100+ dental practices, this session explores the opportunities hidden in your schedule, patient records, and front-desk workflows.\n\nJoin Mona Vahab, MSc, MSc, Dental AI & Practice Intelligence Strategist, to discover what your practice software can reveal — and how to use that information to build a focused 90-day plan. Most offices never look at the answers already waiting in their software; this evening, we will. Together we will work through four questions: Who are the patients you have already lost, and why hasn't anyone noticed? How can a schedule that looks full still be leaving production on the table? What really happens to the calls your front desk can't pick up? And which few numbers in your software quietly predict next year's growth?\n\nThe evening includes networking, light refreshments, open Q&A, and a CE certificate. Presented by CanaDent, DentiCE, and World AI Group.",
    highlights: [
      "Recognize production gaps: understand how a schedule that looks full can still leave revenue opportunities unexplored.",
      "Identify patients who have not returned: explore where to find them in your practice data and what can encourage them to reconnect.",
      "Improve front-desk productivity: examine missed calls, everyday workflows, and where AI can support your team.",
      "Focus on meaningful numbers: discover which practice metrics can help you understand performance and plan for growth.",
      "Turn insights into action: bring your learning together in a practical 90-day plan.",
    ],
    outcomeIntro:
      "An evening masterclass for dentists and practice owners who want to read their own practice data and turn it into focused action. By the end of the session you will be able to:",
    audience: [
      "Dentists looking to understand the growth opportunities hidden in their own data",
      "Practice owners who want a clearer picture of production, recall, and front-desk performance",
      "Practice managers and team leads responsible for scheduling and patient flow",
    ],
    schedule: [
      { day: "6:00 PM", topic: "Welcome & Networking — Meet fellow practice owners over light refreshments." },
      { day: "6:15 PM", topic: "The Leaky Bucket — Where does production slip away when no one is watching?" },
      { day: "6:55 PM", topic: "The Patients Who Never Came Back — Who they are, where to find them, and what brings them back." },
      { day: "7:35 PM", topic: "Break" },
      { day: "7:45 PM", topic: "Your Front Desk, Reimagined — What separates a busy front desk from a productive one, and where AI fits." },
      { day: "8:25 PM", topic: "The Numbers That Matter — Reading your practice data and developing a 90-day plan." },
      { day: "8:50 PM", topic: "Open Q&A & CE Certificates — Bring your toughest practice question." },
    ],
    instructorTitle: "Dental AI & Practice Intelligence Strategist",
    instructorBio:
      "Mona Vahab, MSc, MSc, is a Dental AI & Practice Intelligence Strategist who helps dental teams turn the data already in their practice software into clear, practical decisions. Her work draws on insights gathered from more than 100 dental practices, focusing on recall, scheduling, front-desk workflows, and the handful of metrics that most influence growth.",
    calendar: {
      startUtc: "2026-11-24T23:00:00Z",
      endUtc: "2026-11-25T02:00:00Z",
      timezone: "America/Toronto",
    },
  },
  {
    slug: "botulinum-neurotoxin-for-dentists",
    unlisted: true,
    title: "Botulinum Neurotoxin for Dentists",
    subtitle:
      "Learn when toxin belongs in the treatment of bruxism, masticatory muscle pain and TMD, when it doesn't, and how to deliver it safely.",
    instructor: "Babak Hajilou",
    price: 599,
    priceOptions: [
      { label: "Online Attendance", price: 599 },
      { label: "In-Person (Hands-on) Attendance", price: 1299, originalPrice: 1499 },
    ],
    date: "Sunday, December 6, 2026",
    time: "10:00 AM – 5:00 PM",
    duration: "Full day",
    location: "Hybrid — Online + In-Person (265 Rimrock Rd, North York, ON)",
    ceCredits: "6 CE Credits",
    status: "available",
    category: "Orofacial Pain & Therapeutics",
    format: "Hybrid (Online Lectures + In-Person Hands-on)",
    image: "/course-botulinum-neurotoxin-hajilou.jpeg",
    description:
      "Dentists are often the first to see the signs of masticatory muscle overactivity: worn teeth, failed restorations, tender muscles and morning temporal headaches. This course shows you where botulinum toxin fits in that care — starting with diagnosis, not with injection points.\n\nThe focus is therapeutic: bruxism, masticatory muscle pain and temporomandibular disorders (TMD). You'll learn when toxin genuinely belongs in that treatment, when it doesn't, and how to deliver it safely. You'll study the masseter and temporalis by function, work through reconstitution and dose calculation, and learn the danger zones and complications that shape safe technique.\n\nThis course teaches toxin as an adjunct, not a cure. It treats the muscle, not the cause: it can reduce muscle activity and force, but it does not remove the cause of bruxism or replace splints and behavioural care. The evidence has limits — trials in bruxism and TMD are small and mixed, with no agreed dose — so you'll learn to use toxin as an adjunct and explain those limits to patients. These are generally off-label uses; you'll learn how to discuss that in consent and document each treatment properly.\n\nBefore you register: this course is for licensed dentists. Completing it does not change your scope of practice, and what you may offer depends on your regulator — please check what yours permits before you register.",
    highlights: [
      "Explain how botulinum toxin works and compare the main type A products.",
      "Reconstitute, handle and calculate doses safely.",
      "Identify the masticatory and facial muscles by function.",
      "Assess bruxism, masseter hypertrophy, masticatory muscle pain and TMD before choosing treatment.",
      "Recognise when toxin isn't appropriate and when to refer.",
      "Recognise, prevent and manage complications and emergencies.",
      "Document consent, off-label use and treatment details.",
      "Explain the role, limits and safe delivery of toxin in TMD and masticatory muscle pain.",
    ],
    outcomeIntro:
      "A therapeutic, diagnosis-first course on botulinum toxin for licensed dentists, focused on bruxism, masticatory muscle pain and TMD. By the end of the course you will be able to:",
    audience: [
      "General dentists who manage patients with bruxism or tooth wear.",
      "Restorative dentists concerned about high muscle forces on their work.",
      "Dentists managing masticatory muscle pain or TMD who want a clear, evidence-based approach.",
      "Dentists who want to know when toxin belongs in that care — and when it doesn't.",
    ],
    schedule: [
      {
        day: "10:00 AM – 1:00 PM",
        topic:
          "Theory — Modules 1 to 7, taught live. Join in the classroom or online.",
      },
      {
        day: "1:00 PM – 2:00 PM",
        topic: "Lunch — Online attendance ends before lunch.",
      },
      {
        day: "2:00 PM – 5:00 PM",
        topic:
          "Hands-on — Module 8, for in-person attendees only, in North York.",
      },
    ],
    modules: [
      {
        title: "Module 1 — How the Toxin Works",
        detail:
          "Mechanism of action, onset and duration, product differences, treatment failure and antibodies.",
      },
      {
        title: "Module 2 — Preparation and Safe Technique",
        detail:
          "Storage, reconstitution, dose calculation, injection principles, patient selection, contraindications, drug interactions, consent and records.",
      },
      {
        title: "Module 3 — Safety and Emergencies",
        detail:
          "Neurovascular danger zones, adverse effects, anaphylaxis, distant spread and when to refer.",
      },
      {
        title: "Module 4 — Masticatory Muscles and Bruxism",
        detail:
          "Masseter and temporalis anatomy, types and causes of bruxism, clinical assessment, the evidence, injection technique, masseter hypertrophy and complications.",
      },
      {
        title: "Module 5 — Gummy Smile",
        detail:
          "Smile anatomy, classification and causes, measurement, a treatment decision pathway, technique and complications.",
      },
      {
        title: "Module 6 — Other Therapeutic Uses",
        detail:
          "Sialorrhea, chronic migraine, dystonia and other conditions: what to recognise and who to refer to.",
      },
      {
        title: "Module 7 · Bonus — Facial Aesthetics",
        detail:
          "Facial muscle balance, common treatment areas, danger zones and whole-face assessment.",
      },
      {
        title: "Module 8 · In Person — Hands-on Stations",
        detail:
          "Reconstitution, palpating and marking, masseter and temporalis, smile assessment and upper-face patterns. Modules 1 to 7 are taught online; Module 8 brings the skills together in person.",
      },
    ],
    instructorTitle: "International Medical Graduate · Instructor, Izenca Academy",
    instructorBio:
      "Babak Hajilou is an international medical graduate and instructor at Izenca Academy, with extensive experience in botulinum toxin injection. He has trained medical graduates in injectable procedures, including Botox, PRP and mesotherapy, and his teaching emphasises diagnosis, safe technique and realistic expectations.",
    attendanceModes: [
      {
        label: "Online Attendance",
        kind: "online",
        summary:
          "Join the live online theory program (Modules 1 to 7) from anywhere.",
        includes: [
          "Live online access to the morning theory, Modules 1 to 7",
          "Course booklet",
          "Knowledge checks",
          "Does not include the afternoon hands-on session",
        ],
        access:
          "Your joining link and access details are emailed to you before the course date.",
      },
      {
        label: "In-Person (Hands-on) Attendance",
        kind: "in-person",
        summary:
          "Attend the full program — the morning theory in the classroom and the afternoon hands-on stations with the instructor.",
        location: "265 Rimrock Road, North York, Ontario",
        includes: [
          "Morning theory in the classroom, Modules 1 to 7",
          "Afternoon hands-on stations with the instructor",
          "Course booklet",
          "6 CE Credits",
        ],
        access: "Please plan to arrive 15 minutes early to check in.",
      },
    ],
    calendar: {
      startUtc: "2026-12-06T15:00:00Z",
      endUtc: "2026-12-06T22:00:00Z",
      timezone: "America/Toronto",
    },
  },
  {
    slug: "things-i-wish-someone-had-told-me-series-01",
    title: "Things I Wish Someone Had Told Me – Series 01",
    subtitle: "A New Dentist's Guide to the Real World",
    instructor: "Dr. Fatemeh Hosseinkhani",
    price: 50,
    priceOptions: [
      { label: "Online Attendance", price: 50 },
      { label: "In-Person Attendance", price: 50 },
    ],
    date: "Friday, October 23, 2026",
    time: "2:00 PM – 5:00 PM",
    duration: "3 hours",
    location: "Hybrid — Online + In-Person (265 Rimrock Rd, North York, ON)",
    ceCredits: "2 CE Credits",
    status: "available",
    category: "Practice Management",
    format: "Hybrid (In-Person / Online)",
    image: "/course-things-i-wish.jpeg",
    description:
      "Starting a dental career in Canada involves much more than clinical knowledge. New dentists must learn how dental offices operate, how associates are compensated, how to communicate with patients and team members, and how to manage the professional and financial responsibilities that come with practice.\n\nDesigned for newly licensed dentists and internationally trained dentists entering Canadian practice, this practical course provides an overview of the real-world situations dentists commonly encounter during the early stages of their careers. Dr. Fatemeh Hosseinkhani draws on her experience as an associate dentist, practice owner, educator, and internationally trained dentist to share lessons that are rarely covered in dental school or licensing preparation programs.\n\nParticipants will explore the structure of dental practice in Ontario, the responsibilities of different team members, associate agreements, office culture, insurance and billing, patient communication, informed consent, record keeping, referrals, and professional boundaries. The course also addresses how to recognize the right workplace, respond to difficult situations, manage mistakes and complications, and protect personal well-being.\n\nThe session concludes with practical guidance on financial planning, taxes, insurance, debt management, disability protection, and sustainable career development. Real examples and common workplace scenarios will help participants enter practice with clearer expectations and greater confidence.",
    highlights: [
      "Understand how dental practices operate and how responsibilities are divided among dentists, hygienists, dental assistants, administrators, and treatment coordinators.",
      "Evaluate potential associate positions by considering office culture, clinical systems, scheduling expectations, safety procedures, compensation, and workplace conditions.",
      "Understand common associate compensation arrangements, including billings, collections, assignment and non-assignment practices, and professional expenses.",
      "Communicate more effectively with patients, dental assistants, hygienists, reception staff, office managers, and practice owners.",
      "Explain treatment options, costs, risks, and expectations in clear, patient-friendly language.",
      "Apply the basic principles of informed consent, confidentiality, professional boundaries, and accurate record keeping.",
      "Recognize when to decline treatment, seek support, consult a mentor, or refer a patient to another provider.",
      "Respond professionally to complaints, clinical complications, workplace conflict, and difficult conversations.",
      "Identify key considerations in associate agreements, including termination clauses, payment holdbacks, non-solicitation terms, and restrictive covenants.",
      "Plan for taxes, professional fees, insurance, debt repayment, income interruptions, and long-term financial security.",
      "Develop healthier strategies for managing workload, stress, physical demands, and burnout.",
    ],
    outcomeIntro:
      "Designed for newly licensed and internationally trained dentists entering Canadian practice, this practical session covers the real-world lessons rarely taught in dental school. By the end of the course you will be able to:",
    audience: [
      "Newly licensed dentists beginning clinical practice in Canada",
      "Internationally trained dentists transitioning into the Canadian dental system",
      "Dental students and candidates approaching the final stages of licensing",
      "Associate dentists seeking a clearer understanding of workplace expectations",
      "Dentists planning their first major career move or associate agreement",
    ],
    modules: [
      {
        title: "The Canadian Dental Practice Environment",
        detail:
          "The roles of the RCDSO, ODA, and other professional organizations; the structure of private dental practices and dental service organizations; the responsibilities of associates, owners, hygienists, assistants, and administrative staff; and regulatory certificates, office protocols, and professional obligations.",
      },
      {
        title: "Finding the Right Associate Position",
        detail:
          "Small practices, group practices, and dental service organizations; rural opportunities versus the Greater Toronto Area; office culture, staff turnover, cleanliness, scheduling, and clinical systems; questions to ask before accepting a position; and the signs of a supportive, professionally managed workplace.",
      },
      {
        title: "Working as Part of the Dental Team",
        detail:
          "Communicating with reception staff, assistants, hygienists, and practice owners; setting clear expectations for scheduling and clinical support; respecting working hours, breaks, responsibilities, and workplace boundaries; and building strong relationships within a multicultural dental team.",
      },
      {
        title: "Patient Communication and Professionalism",
        detail:
          "Understanding patient expectations in Canadian dental practice; discussing prevention, treatment options, insurance, and out-of-pocket costs; using clear language without unnecessary clinical terminology; confidentiality, cultural awareness, and professional boundaries; and managing unrealistic expectations and inappropriate requests.",
      },
      {
        title: "Clinical Decision-Making and Risk Management",
        detail:
          "Understanding personal clinical limits; knowing when to say no or refer; informed consent and documentation; record-keeping fundamentals; managing complications and mistakes; responding to complaints and challenging patient interactions; and maintaining respectful relationships with colleagues and specialists.",
      },
      {
        title: "Career and Financial Planning",
        detail:
          "Associate income and common compensation models; taxes, professional fees, and business expenses; emergency savings and income protection; disability and life insurance considerations; debt repayment, investing, and long-term planning; and preventing burnout to build a sustainable career.",
      },
    ],
    instructorTitle: "Dentist · Educator · Practice Owner",
    instructorBio:
      "Dr. Fatemeh Hosseinkhani graduated in dentistry from Tehran University of Medical Sciences in 2014. After moving to Canada, she successfully completed the NDEB equivalency process and board examinations in 2018. She subsequently entered the University of Toronto's International Dentist Advanced Placement Program before choosing to continue her career in clinical practice.\n\nDr. Hosseinkhani has worked as an associate dentist in several practices, including offices in downtown Toronto and Yellowknife. In 2021, she opened her own dental practice and developed it from the ground up.\n\nTeaching has remained an important part of her professional career. She has taught ACS and AFK preparation courses and served as an instructor with the University of Toronto's IDAPP prosthodontics team for four years. Her combined experience as an internationally trained dentist, associate, educator, and practice owner gives her a practical understanding of the challenges dentists face when entering the Canadian workplace.",
    attendanceModes: [
      {
        label: "Online Attendance",
        kind: "online",
        summary: "Join the full live session remotely from anywhere in Canada.",
        includes: [
          "Live online access to the full 3-hour session",
          "2 CE Credits",
        ],
        access:
          "Your joining link and access details are emailed to you before the course date.",
      },
      {
        label: "In-Person Attendance",
        kind: "in-person",
        summary: "Attend on-site with the instructor at our North York facility.",
        location: "265 Rimrock Road, North York, Ontario",
        includes: [
          "On-site attendance with the instructor",
          "2 CE Credits",
        ],
        access: "Please plan to arrive 15 minutes early to check in.",
      },
    ],
    calendar: {
      startUtc: "2026-10-23T18:00:00Z",
      endUtc: "2026-10-23T21:00:00Z",
      timezone: "America/Toronto",
    },
  },
  {
    slug: "advanced-adhesive-dentistry-master-blueprint",
    title: "Advanced Adhesive Dentistry: The Master Blueprint",
    subtitle:
      "How to obtain a comprehensive understanding of predictable, minimally invasive, and long-lasting restorative workflows with zero post-operative sensitivity.",
    instructor: "Dr. Amin Asadollahi",
    price: 600,
    priceOptions: [
      { label: "Online Attendance", price: 600 },
      { label: "In-Person Attendance", price: 799 },
    ],
    date: "Sunday, September 6, 2026",
    time: "9:00 AM – 4:00 PM",
    duration: "6 hours",
    location: "Hybrid — Online + In-Person (265 Rimrock Rd, North York, ON)",
    ceCredits: "6 CE Credits",
    status: "available",
    category: "Restorative Dentistry",
    format: "Hybrid (In-Person / Online)",
    image: "/course-adhesive-dentistry-poster.jpeg",
    instructorPhoto: "/dr-amin-asadollahi.png",
    description:
      "Transitioning to a truly biomimetic and minimally invasive practice requires moving past traditional mechanical retention and understanding the sophisticated mechanics of modern adhesion. Because advanced adhesive dentistry is an incredibly comprehensive and multi-layered discipline, it cannot be mastered in a single day. Instead, this intensive 6-hour course is designed to serve as your ultimate foundational platform and comprehensive overview. Led by an experienced clinician and educator, this session maps out the entire adhesive landscape, providing the big-picture clarity you need before diving into specific technical execution.\n\nThis course serves as the mandatory preliminary blueprint for a series of upcoming, consecutive deep-dive sessions. Over 6 hours, we will establish the structural framework of modern adhesion, covering the core principles of advanced rubber dam isolation, dental histology, and modern caries and crack management. We will break down the chemistry behind modern dentin bonding agents, and explore the clinical logic behind Immediate Dentin Sealing (IDS) and Deep Margin Elevation (DME). Finally, we will overview how to control the C-factor to manage polymerization stress, shifting from direct composite restorations to semi-direct and indirect options. By the end of this course, participants will not only understand how these components interconnect to eliminate post-operative sensitivity, but they will also possess the essential conceptual roadmap required to excel in the subsequent step-by-step, hands-on modules.",
    highlights: [
      "Understand Absolute Isolation Dynamics: Gain a clear understanding of how advanced rubber dam isolation, clamp selection, and inversion techniques protect the hybrid layer from moisture.",
      "Correlate Histology with Substrate Chemistry: Comprehend how bonding protocols must change when treating enamel versus deep, cracked, or caries-affected dentin.",
      "Differentiate Bonding Systems: Grasp the fundamental differences between various generations of dentin bonding agents to eliminate clinical guesswork.",
      "Recognize Sensitivity-Prevention Protocols: Understand the clinical rationale and biological benefits of utilizing Immediate Dentin Sealing (IDS) and Deep Margin Elevation (DME).",
      "Identify Stress Management Strategies: Learn how the C-factor impacts the adhesive interface and understand the concepts behind decoupled mechanics and layering.",
      "Navigate the Restorative Spectrum: Establish a clear conceptual framework for deciding when a clinical case calls for direct, semi-direct, or indirect adhesive restorations.",
    ],
    outcomeIntro:
      "Build a clear clinical framework for predictable, minimally invasive adhesive restorations — with protocols designed to reduce post-operative sensitivity. By the end of the day you will be able to:",
    audience: [
      "General dentists moving toward minimally invasive, adhesion-first restorative care.",
      "Restorative and cosmetic dentists refining their bonding and biomimetic protocols.",
      "Dental professionals who want a structured overview before advanced, hands-on modules.",
    ],
    modules: [
      {
        title: "Absolute Isolation",
        detail:
          "Advanced rubber dam isolation, clamp selection, and inversion techniques that protect the hybrid layer from moisture.",
      },
      {
        title: "Histology & Substrate",
        detail:
          "How enamel, deep dentin, cracked, and caries-affected substrates differ — and why bonding protocols must adapt to each.",
      },
      {
        title: "Bonding Systems",
        detail:
          "The chemistry and generational differences between modern dentin bonding agents, and how to choose with confidence.",
      },
      {
        title: "IDS & DME",
        detail:
          "The clinical logic and biological rationale behind Immediate Dentin Sealing and Deep Margin Elevation.",
      },
      {
        title: "Stress Management",
        detail:
          "How the C-factor drives polymerization stress, and the concepts behind decoupled mechanics and layering.",
      },
      {
        title: "The Restorative Spectrum",
        detail:
          "A framework for deciding between direct, semi-direct, and indirect adhesive restorations, case by case.",
      },
    ],
    instructorTitle: "Course Instructor · CanaDent Faculty",
    instructorBio:
      "Dr. Amin Asadollahi leads CanaDent's adhesive dentistry curriculum, focused on predictable, minimally invasive, and biomimetic restorative workflows. He developed this Master Blueprint as the foundational overview that maps the entire adhesive landscape before practitioners move into the step-by-step, hands-on modules that follow.",
    attendanceModes: [
      {
        label: "Online Attendance",
        kind: "online",
        summary: "Join the full live session remotely from anywhere in Canada.",
        includes: [
          "Live online access to the full 6-hour session",
          "6 CE Credits",
        ],
        access:
          "Your joining link and access details are emailed to you before the course date.",
      },
      {
        label: "In-Person Attendance",
        kind: "in-person",
        summary: "Attend on-site with the instructor at our North York facility.",
        location: "265 Rimrock Road, North York, Ontario",
        includes: [
          "On-site attendance with the instructor",
          "Lunch and refreshments provided",
          "6 CE Credits",
        ],
        access: "Please plan to arrive 15 minutes early to check in.",
      },
    ],
    calendar: {
      startUtc: "2026-09-06T13:00:00Z",
      endUtc: "2026-09-06T20:00:00Z",
      timezone: "America/Toronto",
    },
  },
  {
    slug: "daily-unique-orthodontic-techniques",
    title: "Daily and Unique Orthodontic Techniques for Prosthodontics",
    navLabel: "Orthodontic Techniques",
    subtitle:
      "How to obtain a comprehensive understanding of evidence-based aligner therapy, advanced biomechanics, and efficient clinical workflows for predictable treatment outcomes.",
    instructor: "Dr. John C. Voudouris, DDS, D.Ortho, MSc.(D)",
    price: 399,
    priceOptions: [
      { label: "In-Person Attendance", price: 599, originalPrice: 999 },
      { label: "Online Attendance", price: 399, originalPrice: 450 },
    ],
    date: "Sunday, March 7, 2027",
    time: "9:00 AM – 4:00 PM",
    duration: "6 hours",
    location: "Hybrid — Online + In-Person (265 Rimrock Rd, North York, ON)",
    ceCredits: "6 CE Credits (PACE Approved)",
    status: "available",
    category: "Orthodontics",
    format: "Hybrid (In-Person / Online)",
    image: "/course-orthodontic-prosthodontics-2027-v2.jpg",
    description:
      "Achieving predictable, efficient, and biologically sound orthodontic treatment with clear aligners requires more than simply prescribing attachments or following default software setups. Successful aligner therapy depends on understanding biomechanics, evidence-based treatment planning, supercorrection strategies, and the appropriate integration of auxiliary appliances. Because modern aligner orthodontics is a comprehensive and rapidly evolving discipline, it cannot be mastered in a single day. Instead, this intensive 6-hour course is designed to provide participants with a comprehensive foundation and clinical blueprint for advanced aligner therapy.\n\nLed by experienced clinicians, this course presents the biological principles and biomechanical concepts that underpin predictable tooth movement with clear aligners. Participants will learn the rationale behind evidence-based attachment design, the JV Supercorrection Rx, digital treatment planning, and the incorporation of modern auxiliaries to improve treatment efficiency while minimizing refinements.\n\nThrough numerous finished clinical cases, attendees will explore practical solutions for treating deep bite, open bite, Class II and Class III malocclusions, transverse discrepancies, impacted teeth, and complex interdisciplinary orthodontic–prosthodontic cases. Special emphasis will be placed on understanding digital workflows, evidence-based biomechanics, and clinical decision-making that can be immediately incorporated into everyday practice.\n\nThe course combines comprehensive lectures with hands-on demonstrations of innovative orthodontic auxiliaries, including the U2 Seater, Molar Intruder™️, Anterior Intruder™️, and the Experience®️ low-profile self-ligating bracket system, providing participants with practical techniques to increase treatment predictability and efficiency.\n\nParticipants will also receive the opportunity to obtain the full-colour hardcover textbook Excellence and Efficiency, providing an extensive evidence-based reference for continued clinical learning.\n\nBy the end of this course, participants will possess a structured conceptual framework for planning, executing, and finishing aligner treatments with greater confidence, efficiency, and predictability.",
    highlights: [
      "Understand the biological and biomechanical principles governing predictable tooth movement with clear aligners.",
      "Apply evidence-based attachment design and the JV Supercorrection Rx to improve treatment accuracy and reduce refinements.",
      "Develop efficient digital workflows for diagnosis, treatment planning, and aligner prescription.",
      "Recognize appropriate indications for auxiliary appliances, including the U2 Seater, Molar Intruder™️, and Anterior Intruder™️, to enhance treatment outcomes.",
      "Integrate low-profile self-ligating bracket therapy with aligner treatment when clinically indicated.",
      "Diagnose and manage common orthodontic challenges including deep bite, open bite, Class II, Class III, transverse discrepancies, impacted teeth, and interdisciplinary restorative cases.",
      "Interpret current scientific evidence supporting modern aligner biomechanics and evidence-based clinical protocols.",
      "Apply practical clinical tips and treatment strategies that can be immediately incorporated into daily orthodontic and interdisciplinary practice.",
    ],
    outcomeIntro:
      "This intensive 6-hour course provides a comprehensive foundation and clinical blueprint for advanced aligner therapy, built on biological principles, evidence-based biomechanics, and real finished cases. By the end of the session you will be able to:",
    audience: [
      "General dentists incorporating clear aligner therapy into their practice",
      "Orthodontists seeking advanced, evidence-based aligner biomechanics",
      "Prosthodontists managing interdisciplinary orthodontic–restorative cases",
      "Clinicians who want to improve aligner predictability and reduce refinements",
    ],
    modules: [
      {
        title: "Biomechanical Foundations of Aligner Therapy",
        detail:
          "The biological principles and biomechanical concepts that underpin predictable tooth movement with clear aligners, and why modern aligner orthodontics is a comprehensive, rapidly evolving discipline rather than a single-day technique.",
      },
      {
        title: "Evidence-Based Attachment Design & the JV Supercorrection Rx",
        detail:
          "The rationale behind evidence-based attachment design and the JV Supercorrection Rx, used to improve treatment accuracy and minimize the number of refinements.",
      },
      {
        title: "Digital Treatment Planning & Workflows",
        detail:
          "Digital diagnosis, treatment planning, and aligner prescription, with efficient workflows and decision-making that can be incorporated directly into everyday practice.",
      },
      {
        title: "Managing Complex Malocclusions",
        detail:
          "Practical solutions from numerous finished clinical cases: deep bite, open bite, Class II and Class III malocclusions, transverse discrepancies, impacted teeth, and complex interdisciplinary orthodontic–prosthodontic cases.",
      },
      {
        title: "Modern Auxiliaries & Hands-On Demonstrations",
        detail:
          "Hands-on demonstrations of innovative orthodontic auxiliaries — the U2 Seater, Molar Intruder™, Anterior Intruder™, and the Experience® low-profile self-ligating bracket system — and when to integrate them with aligner treatment.",
      },
      {
        title: "Reference & Continued Learning",
        detail:
          "The opportunity to obtain the full-colour hardcover textbook Excellence and Efficiency, an extensive evidence-based reference for continued clinical learning after the course.",
      },
    ],
    instructorTitle: "Orthodontist · Course Instructor",
    attendanceModes: [
      {
        label: "In-Person Attendance",
        kind: "in-person",
        summary: "Attend on-site with the instructor at our North York facility.",
        location: "265 Rimrock Road, North York, Ontario",
        includes: [
          "On-site attendance with the instructor",
          "Lunch and refreshments provided",
          "6 CE Credits (PACE Approved)",
        ],
        access: "Please plan to arrive 15 minutes early to check in.",
      },
      {
        label: "Online Attendance",
        kind: "online",
        summary: "Join the full live session remotely from anywhere in Canada.",
        includes: [
          "Live online access to the full 6-hour session",
          "6 CE Credits (PACE Approved)",
        ],
        access:
          "Your joining link and access details are emailed to you before the course date.",
      },
    ],
    calendar: {
      startUtc: "2027-03-07T14:00:00Z",
      endUtc: "2027-03-07T21:00:00Z",
      timezone: "America/Toronto",
    },
  },
  {
    slug: "endo-course-for-general-dentists",
    title: "Endo Course For General Dentists",
    subtitle: "Precision Endo: From Access to Apex",
    instructor: "Dr. Hengameh Bakhtiar (DDS, MSc, FRCD(C))",
    price: 768,
    originalPrice: 1280,
    date: "Friday, June 5, 2026",
    time: "8:30 AM – 5:30 PM",
    duration: "9 hours",
    location: "West Beaver Creek Road, Richmond Hill, Ontario",
    status: "sold-out",
    category: "Endodontics",
    format: "In-Person Hands-On",
    image: "/course-endo-general.png",   // user-supplied screenshot (kept as primary)
    posterImage: "/course-endo-poster.png",
    description:
      "A comprehensive full-day endodontics course designed specifically for general dentists. This course covers everything from proper access cavity preparation through to working length determination, canal instrumentation, and obturation. Led by a certified endodontist, participants will develop the confidence and skills to handle a wider range of endo cases in their own practice.",
    highlights: [
      "Access cavity design and coronal flaring",
      "Working length determination with electronic apex locators",
      "Rotary file systems — technique and sequencing",
      "Canal obturation methods",
      "Case selection and referral criteria",
    ],
  },
  {
    slug: "your-first-financial-steps-as-a-dentist",
    title: "Your First Financial Steps as a New Dentist",
    instructor: "Mohammad Hossein Mohammadi, Financial Advisor",
    price: 0,
    isFree: true,
    date: "Sunday, May 31",
    time: "11:00 AM – 2:00 PM",
    duration: "3 hours",
    location: "20 Cachet Woods Ct., Markham",
    ceCredits: "2 CE Credits (Type 3)",
    status: "sold-out",
    category: "Practice Management",
    format: "Seminar",
    image: "/course-financial-steps.png",
    description:

      "A practical, insight-driven session focused on real financial decisions dentists face in their first years entering practice as associates. The course covers managing debt effectively while building financial growth and protecting your income and future. Limited seating ensures an interactive and personal learning experience.",
    highlights: [
      "Debt management strategies for early-career dentists",
      "Cash flow prioritization",
      "Early-stage investing fundamentals",
      "Income protection principles",
      "Real-world financial planning scenarios",
    ],
  },
  {
    slug: "overcoming-severe-curvatures-and-ledges-in-endodontics",
    title: "Overcoming Severe Curvatures and Ledges in Endodontics",
    instructor: "Dr. Kalantar Motamedi",
    price: 390,
    date: "May 16, 2026",
    time: "1:00 PM – 4:00 PM",
    duration: "3 hours",
    location: "Online",
    ceCredits: "3 CE Credits",
    status: "sold-out",
    category: "Endodontics",
    format: "Online Lecture",
    image: "/course-overcoming-curvatures.jpeg",
    description:
      "An advanced online lecture delivering practical, step-by-step clinical insights based on real cases for managing some of the most challenging situations in endodontics — severely curved canals and ledged root canal systems. Dr. Kalantar Motamedi shares his unique and innovative method for bypassing severe ledges, along with hybrid and crown-down shaping approaches applicable in daily practice.",
    highlights: [
      "Techniques for negotiating severely curved canals",
      "Hybrid and crown-down shaping methods",
      "Dr. Motamedi's unique ledge-bypass method",
      "Daily practice shaping strategies",
      "Real case walkthroughs and immediately applicable clinical tips",
    ],
  },
  {
    slug: "post-extraction-site-management",
    title: "Post-Extraction Site Management",
    instructor: "Clinical Periodontist & Biomaterials Specialist",
    price: 400,
    originalPrice: undefined,
    date: "April 19, 2026",
    time: "10:00 AM – 4:00 PM",
    duration: "6 hours",
    location: "Hybrid — Online + In-Person (265 Rimrock Road, Units 209, North York, ON)",
    ceCredits: "3 CE Credits (online) / 6 CE Credits (in-person)",
    status: "sold-out",
    category: "Oral Surgery / Periodontics",
    format: "Hybrid",
    image: "/course-post-extraction.jpeg",
    description:
      "An evidence-based program on socket grafting and alveolar ridge preservation for implant site preparation. The course covers bone graft biomaterials, barrier membranes, suturing techniques, guided bone regeneration, ridge augmentation, and complication management. The in-person session includes hands-on practice on simulated models.",
    highlights: [
      "Bone remodeling biology and defect classification",
      "Graft material and membrane selection and handling",
      "Hands-on alveolar ridge preservation on simulated models",
      "Suturing technique demonstration",
      "Ridge augmentation protocols",
      "Complication recognition and management",
    ],
    priceOptions: [
      { label: "Online Lecture (3 CE Credits)", price: 400 },
      { label: "Full Registration — Online + Hands-On (6 CE Credits)", price: 790 },
    ],
  },
  {
    slug: "root-to-resolution",
    title: "Root to Resolution",
    subtitle: "The Endo Complications Symposium: An Essential Endodontics Master Class",
    instructor: "Dr. Hengameh Bakhtiar",
    price: 1500,
    originalPrice: 1750,
    date: "July 6, 2025",
    time: "9:00 AM – 7:00 PM",
    duration: "10 hours",
    location: "York Mills Road & Don Mills Road, North York, Ontario",
    ceCredits: "9 CE Credits",
    status: "sold-out",
    category: "Endodontics",
    format: "In-Person Hands-On",
    image: "/course-root-to-resolution.jpg",
    description:
      "A master class for general dentists focusing on advanced endodontic techniques and real-world complication management. The program integrates didactic sessions with hands-on practice on extracted teeth in a small-group format (2 students per table, 18 participants total), ensuring personalized instruction from an experienced endodontist.",
    highlights: [
      "Integrated didactic and hands-on learning format",
      "Practice on extracted teeth",
      "Small group format: 2 students per table, 18 participants maximum",
      "Advanced complication management strategies",
      "Full day with comprehensive course agenda",
    ],
  },
  {
    slug: "ai-in-modern-dentistry-vancouver",
    title: "AI in Modern Dentistry — Vancouver",
    instructor: "Multiple Speakers: Innovators, Industry Experts & Academia",
    price: 499,
    date: "September 21, 2024",
    location: "Terminal City Club, 837 West Hastings St, Vancouver, BC V6C 1B6",
    ceCredits: "6 CE Credits",
    status: "sold-out",
    category: "Technology & Innovation",
    format: "Seminar",
    image: "/course-ai-dentistry.png",
    description:
      "A forward-looking seminar exploring artificial intelligence's transformative role in modern dentistry. Presentations from innovators, industry leaders, and academics focus on dental procedures using AI — including diagnostic applications, treatment improvement, machine learning for radiology, and AI's evolving role in healthcare delivery.",
    highlights: [
      "AI-powered diagnostics and treatment planning",
      "Machine learning applications in dental radiology",
      "Industry expert and academic panel discussions",
      "AI's evolution in healthcare delivery",
      "Full lecture sessions",
    ],
  },
  {
    slug: "complications-in-implant-dentistry",
    title: "Complications in Implant Dentistry",
    subtitle: "How to Avoid, How to Manage",
    instructor: "Multiple Speakers",
    price: 349,
    date: "May 18",
    location: "S3PACE Business Event Center, 205 Placer Ct Main Level, North York, ON M2H 0A9",
    ceCredits: "5–8 CE Credits",
    status: "sold-out",
    category: "Implant Dentistry",
    format: "Lecture + Workshop",
    image: "/course-complications-implant.jpeg",
    description:
      "A focused program on dental implant complications — how to prevent them and how to manage them when they occur. Through lectures and panel discussions, attendees gain practical strategies for avoiding the most common implant failures, with an optional hands-on workshop component for full CE credit registration.",
    highlights: [
      "Evidence-based implant complication prevention",
      "Panel discussions with experienced clinicians",
      "Prosthetic and surgical complication management",
      "Optional hands-on workshop",
    ],
    priceOptions: [
      { label: "Lecture and Panel Discussion (5 CE Credits)", price: 349 },
      { label: "Full Registration incl. Workshop (8 CE Credits)", price: 799 },
    ],
  },
  {
    slug: "fundamentals-of-implant-dentistry",
    title: "Fundamentals of Implant Dentistry",
    instructor:
      "Dr. Behnam Bohluli, Dr. Mahmood Abu Roja, Dr. Maziar Shahzad Dowlatshahi, Dr. Jaffar Sadegh Pakroo, Dr. Masoud Varshosaz, Dr. Cem Sener",
    price: 9900,
    date: "6 Weekends — January & February",
    location: "Oris Dental Clinic",
    status: "sold-out",
    category: "Implant Dentistry",
    format: "Seminar Series",
    image: "/course-fundamentals-implant.jpg",
    description:
      "A comprehensive 6-weekend implant program covering the full spectrum of implant dentistry from foundational principles to advanced surgical and prosthetic techniques. Taught by a multidisciplinary team of renowned specialists, this intensive series is designed for dentists and dental staff seeking to integrate implant services into their practice.",
    highlights: [
      "Multidisciplinary faculty of six specialist instructors",
      "Six weekends of intensive training",
      "Surgical and prosthetic implant protocols",
      "Case-based learning from beginner to advanced",
      "Designed for dentists and dental staff",
    ],
  },
  {
    slug: "oral-surgery-for-general-dentists",
    title: "Oral Surgery for General Dentists",
    instructor: "Specialist Faculty",
    price: 3000,
    originalPrice: 4000,
    date: "April & May 2024",
    duration: "5 days",
    location: "265 Rimrock Road, Units 209, North York, ON M3J3A6",
    status: "sold-out",
    category: "Oral Surgery",
    format: "In-Person",
    image: "/course-oral-surgery.jpg",
    description:
      "A five-day intensive oral surgery program designed to elevate the surgical competencies of general dentists. Each day targets a distinct area of oral surgery, combining didactic instruction with clinical application.",
    schedule: [
      { day: "Day 1", topic: "Local Anesthesia and Mild Sedation" },
      { day: "Day 2", topic: "Imaging, CBCT, and Radiology" },
      { day: "Day 3", topic: "Basic Surgical Techniques" },
      { day: "Day 4", topic: "Periodontal Surgery" },
      { day: "Day 5", topic: "Wisdom Teeth Extractions Under General Anesthesia Clinical Session" },
    ],
  },
  {
    slug: "the-secret-of-dental-office-management",
    title: "The Secret of Dental Office Management",
    instructor:
      "Linda Anderson, Dr. Chris Swayze, Ozhan Asi, Kimberly Pacula, Ali Basiri, Mona Vahab",
    price: 199,
    date: "March 26, 2023",
    location: "BMO IFL Centre, 3550 Pharmacy Ave, M1W 3Z3",
    ceCredits: "7 CE Points (Category 3)",
    status: "sold-out",
    category: "Practice Management",
    format: "Seminar",
    image: "/course-office-management.jpg",
    description:
      "A multi-speaker seminar uncovering the operational, financial, and human-resource strategies behind a thriving dental practice. Industry leaders and experienced clinicians share real-world insights on team management, patient experience, marketing, and financial performance.",
    highlights: [
      "Multi-speaker format with diverse practice management experts",
      "Team communication and leadership strategies",
      "Patient experience and retention",
      "Practice financial performance",
      "Separate pricing tracks for dentists and staff",
    ],
    priceOptions: [
      { label: "Dentist Registration", price: 249 },
      { label: "Staff Registration", price: 199 },
    ],
  },
  {
    slug: "challenges-of-all-on-4-total-rehabilitation",
    title: "Challenges of All-On-4 Total Rehabilitation",
    instructor: "Professor Paulo Malo",
    price: 999,
    date: "Saturday & Sunday, March 4–5, 2023",
    time: "9:00 AM – 5:00 PM",
    duration: "2 days",
    location: "265 Rimrock Road, Units 209, North York, ON M3J3A6",
    ceCredits: "11 CE Credits",
    status: "sold-out",
    category: "Implant Dentistry",
    format: "Lecture + Hands-On Workshop",
    image: "/course-all-on-4.jpg",
    description:
      "A two-day program with Professor Paulo Malo — the originator of the All-on-4® Treatment Concept — reviewing the evidence-based principles of full-arch rehabilitation. The course covers the evolution of the MALO protocol, new products including zygomatic and short implants, and clinical applications for the most complex edentulous cases.",
    highlights: [
      "Review of All-on-4® principles, advantages, and biomechanics",
      "MALO protocol evolution and current challenges",
      "All-on-4® variants: Standard, Hybrid, Double-Zygoma™, Extreme",
      "New implant products for complex cases",
      "Diagnosis and treatment planning for total rehabilitation",
    ],
  },
  {
    slug: "root-canal-cleaning-and-shaping",
    title: "Root Canal Cleaning and Shaping — Make the Task Simple",
    instructor: "Dr. Farzad Salehipour, FRCD(C)",
    price: 399,
    date: "Sunday, January 29, 2023",
    time: "9:00 AM – 1:30 PM",
    location: "265 Rimrock Road, Units 209/211, North York, ON M3J3A6",
    ceCredits: "4 CE Credits",
    status: "sold-out",
    category: "Endodontics",
    format: "In-Person",
    image: "/course-root-canal.jpg",
    description:
      "A practical half-day seminar with Dr. Farzad Salehipour, FRCD(C) — a certified endodontist and Fellow of the Royal College of Dentists of Canada with specialty training from Tehran University and the Dental Specialty Assessment and Training Program at the University of Toronto. The course simplifies the cleaning and shaping phase of root canal therapy for general dentists.",
    highlights: [
      "Systematic approach to root canal cleaning and shaping",
      "File system selection and sequencing",
      "Practical tips for reducing procedural errors",
      "Taught by a Fellow of the Royal College of Dentists of Canada",
    ],
  },
  {
    slug: "anatomy-and-layering-composite-veneers",
    title: "Anatomy and Layering Technique in Composite Veneers",
    instructor: "Dr. Sandra Khodabandelou",
    price: 1099,
    date: "Sunday, October 23",
    time: "9:00 AM – 5:00 PM",
    duration: "Full day",
    location: "Toronto",
    ceCredits: "7 CE Credits (Category 2)",
    status: "sold-out",
    category: "Cosmetic Dentistry",
    format: "In-Person Hands-On",
    image: "/course-anatomy-layering.jpg",
    description:
      "A full-day hands-on course with Dr. Sandra Khodabandelou exploring the artistic and technical dimensions of composite veneer fabrication. Participants develop a deep understanding of tooth anatomy and master the layering technique to achieve lifelike esthetic results with direct composite materials.",
    highlights: [
      "Dental anatomy principles for composite layering",
      "Step-by-step layering technique demonstration",
      "Hands-on practice with direct composite",
      "Color matching and characterization",
      "Finishing and polishing protocols",
    ],
  },
  {
    slug: "arch-seminar-all-on-x",
    title: "Immediate All-On-X Digital Solution — Full Arch Seminar",
    instructor: "Dr. Ammar Taimish",
    price: 399,
    date: "November 20, 2022",
    time: "8:30 AM – 4:30 PM",
    duration: "8 hours",
    location: "Toronto",
    status: "sold-out",
    category: "Implant Dentistry",
    format: "Lecture + Hands-On",
    image: "/course-arch-seminar.png",
    description:
      "A full-day seminar with Dr. Ammar Taimish — NYU College of Dentistry graduate with 20+ years of implant clinical experience — covering the full arch implant-supported restoration workflow. Learn how digital integration makes full-arch procedures less time-consuming, more predictable, and less traumatic for patients. Includes hands-on practice using a typodont.",
    highlights: [
      "Science and technology of full-arch rehabilitation",
      "Why immediate full arch restorations",
      "Clinical and digital workflow instruction",
      "Hands-on practice using typodont",
      "Q&A and networking session",
    ],
  },
  {
    slug: "composite-ceramic-inlay-onlay",
    title: "Composite & Ceramic Inlay & Onlay (Direct & Indirect)",
    subtitle: "Lecture, Demo, and Hands-On",
    instructor: "Dr. Ebrahim Aminsalehi, DDS, MS in Operative & Restorative Dentistry",
    price: 695,
    date: "July 25, 2021",
    time: "9:00 AM – 5:30 PM",
    duration: "Full Day",
    location: "Online",
    ceCredits: "7 CE Credits (Category 2)",
    status: "available",
    category: "Restorative Dentistry",
    format: "Online",
    image: "/course-inlay-onlay-aminsalehi.png",
    description:
      "A full-day hands-on program covering direct and indirect composite and ceramic inlay and onlay restorations. Dr. Ebrahim Aminsalehi — a specialist in Operative and Restorative Dentistry — guides participants through the clinical rationale, preparation design, material selection, and placement techniques for both composite and ceramic options.",
    highlights: [
      "Direct vs. indirect inlay and onlay decision-making",
      "Preparation design for composite and ceramic restorations",
      "Material selection: composite vs. ceramic",
      "Live demonstration and hands-on practice",
      "7 CE Credits (Category 2, PACE Approved)",
    ],
  },
  {
    slug: "dionavi-full-arch-surgery-process",
    title: "DIONavi. Full Arch Surgery Process",
    subtitle: "Lecture, Demo and Hands-On",
    instructor: "Dr. Mehdi Adibrad",
    price: 249,
    originalPrice: 249,
    date: "Sunday, August 22, 2021",
    time: "9:00 AM – 5:00 PM",
    duration: "Full Day",
    location: "ConfiDentist",
    ceCredits: "7 CE Credits",
    status: "sold-out",
    category: "Implant Dentistry",
    format: "Lecture + Demo + Hands-On",
    image: "/course-dionavi-full-arch.png",
    description:
      "A full-day immersive program covering the complete DIONavi full arch surgery workflow — from planning to execution. Dr. Mehdi Adibrad leads participants through lecture, live demonstration, and hands-on practice to build competency in guided full arch implant surgery using the DIONavi system.",
    highlights: [
      "Full arch implant surgery planning with DIONavi",
      "Live demonstration of the DIONavi guided surgery protocol",
      "Hands-on practice component",
      "7 CE credits for a full day of learning",
      "Collaborative session with EverSmiles and DIONavi specialists",
    ],
  },
  {
    slug: "tmj-radiologic-diagnosis",
    title: "TMJ Radiologic Diagnosis",
    instructor: "Dr. Masoud Varshosaz",
    price: 79,
    date: "July 30, 2022",
    time: "11:00 AM Toronto Time",
    location: "Online",
    ceCredits: "2 CE Credits",
    status: "sold-out",
    category: "Radiology",
    format: "Online Seminar",
    image: "/course-tmj-radiologic.png",
    description:
      "An online seminar on the radiologic diagnosis of temporomandibular joint (TMJ) disorders. Dr. Masoud Varshosaz covers imaging modalities, diagnostic interpretation, and clinical decision-making for TMJ pathology — providing practical tools for general dentists to improve their diagnostic accuracy.",
    highlights: [
      "Radiologic interpretation of TMJ anatomy and pathology",
      "Imaging modality selection for TMJ assessment",
      "Diagnostic criteria for common TMJ disorders",
      "Clinical correlation and treatment planning implications",
    ],
  },
  {
    slug: "developing-treatment-plan-dentistry",
    title: "Developing Treatment Plan in Dentistry: Definitive Phase of Treatment",
    instructor: "Dr. Mehdi Adibrad",
    price: 79,
    originalPrice: 79,
    date: "August 20, 2022",
    location: "Online",
    ceCredits: "2 CE Credits",
    status: "sold-out",
    category: "Treatment Planning",
    format: "Online Seminar",
    image: "/course-treatment-plan-adibrad.png",
    description:
      "An online seminar covering the definitive phase of treatment planning in dentistry. Dr. Mehdi Adibrad guides participants through systematic approaches to building comprehensive, evidence-based treatment plans — from initial diagnosis through to final restorative decisions. A practical session designed to sharpen clinical decision-making for general dentists.",
    highlights: [
      "Systematic framework for comprehensive treatment planning",
      "Definitive phase decision-making strategies",
      "Evidence-based approach to restorative sequencing",
      "Case-based learning with real clinical examples",
    ],
  },
];

export function getCourse(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export const categories = [...new Set(courses.map((c) => c.category))];
