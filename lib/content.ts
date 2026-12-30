/**
 * ALL site copy and data lives here.
 *
 * Anything marked PLACEHOLDER is illustrative and MUST be replaced with real
 * information before launch (testimonials, client logos, stats, projects).
 */

// Name, address and phone (NAP) follow the official pricing card. Keep them identical
// everywhere: this site, the schema in app/layout.tsx, Google Business Profile and directories.
export const brand = {
  name: "ITBIZone",
  legalName: "ITBIZone Technologies Private Limited",
  founder: "Abhishek Venkatesh",
  founderInitials: "AV",
  founderRole: "Founder & Creative Director",
  city: "Bengaluru",
  cityAlt: "Bangalore",
  region: "Karnataka",
  country: "IN",
  address: {
    street: "Sy. No. 13/1, Site No. 21, 4th Floor, Narasappa Road, near Metro Pillar 471, T. Dasarahalli",
    postalCode: "560057",
  },
  hours: { label: "Monday to Friday, 9 am to 6 pm", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
  email: "contact@itbizone.com",
  phone: "+91 95351 11129",
  phoneHref: "tel:+919535111129",
  whatsapp: "+91 95351 11129",
  whatsappHref: "https://wa.me/919535111129",
  url: "https://www.itbizone.com",
  cta: "Start a Project",
  ctaHref: "#contact",
  description:
    "ITBIZone is a Bengaluru agency for websites, social media and digital marketing: custom Next.js sites, content and posting, SEO and Google and Meta ads, handled by one team.",
} as const;

export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${brand.legalName}, ${brand.address.street}, ${brand.city} ${brand.address.postalCode}`,
)}`;

/**
 * Sections switched off until real content exists. They were filled with sample
 * testimonials, client names, stats and projects, which must not ship as if real.
 * Add the real content in this file, then flip the flag to true.
 */
export const features = {
  work: false, // needs real projects + screenshots
  testimonials: false, // needs real, attributable client quotes
  clientLogos: false, // needs real client names/logos
  stats: false, // needs real numbers
};

export const nav = (
  [
    { id: "work", label: "Work", show: features.work },
    { id: "services", label: "Services", show: true },
    { id: "process", label: "Process", show: true },
    { id: "reviews", label: "Reviews", show: features.testimonials },
    { id: "pricing", label: "Pricing", show: true },
    { id: "faq", label: "FAQ", show: true },
  ] as const
).filter((n) => n.show);

/* ───────── Hero ───────── */
export const hero = {
  badge: "2 slots open this month",
  titleDark: "Websites, social media and ads that",
  titleAccent: "perform.",
  titleMuted: "zone by zone.",
  sub: "We’re a Bengaluru team that builds your website, runs your social media and manages your SEO and ads, so everything digital is handled under one roof.",
  secondaryCta: { label: "See pricing", href: "#pricing" },
  showreel: {
    // Web-optimised encode of public/video/ITBIZone brand film.mp4 (re-encode if the film changes).
    src: "/video/brand-film.mp4" as string | null,
    poster: "/video/brand-film-poster.webp",
    label: "ITBIZone brand film",
  },
  // Three parallax columns; the middle item of column 2 becomes the showreel.
  columns: [
    ["/work/kora.webp", "/work/thali.webp", "/work/brightpath.webp", "/work/neel.webp"],
    ["/work/fieldnote.webp", "/work/showreel.webp", "/work/mitti.webp", "/work/orbit.webp"],
    ["/work/aranya.webp", "/work/pulse.webp", "/work/kora.webp", "/work/thali.webp"],
  ],
};

/* ───────── About + logos ───────── */
export const about = {
  eyebrow: "Who we are",
  paragraph:
    "ITBIZone is a design-led studio that treats every brand like a city: planned zone by zone, built to last, and designed for the people who move through it. We pair design, engineering and marketing under one roof, so the website you sign off is the same one that gets found, posted about and advertised. No bloated teams, no endless decks. Just sharp work, honest timelines and websites that earn their keep.",
  logosLabel: "Trusted by teams who ship",
  // PLACEHOLDER — replace with real client names / SVG logos, then set features.clientLogos = true.
  logos: [
    { name: "Kora", glyph: "circle" },
    { name: "Fieldnote", glyph: "square" },
    { name: "Aranya", glyph: "leaf" },
    { name: "Mitti", glyph: "drop" },
    { name: "Orbit", glyph: "ring" },
    { name: "Brightpath", glyph: "spark" },
    { name: "Pulse", glyph: "wave" },
    { name: "Neel", glyph: "triangle" },
  ],
} as const;

/* ───────── Work ───────── */
export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
  /** What the screenshot shows, e.g. "Kora checkout page on a phone". Empty means decorative. */
  imageAlt?: string;
  span: 4 | 6 | 8;
  year: string;
};

// PLACEHOLDER — sample projects; swap in real case studies + screenshots in /public/work,
// write each `imageAlt`, then set features.work = true.
export const work = {
  eyebrow: "High-craft projects",
  titleMuted: "Selected",
  titleDark: "Work",
  intro: "A few recent launches across fintech, hospitality, retail and SaaS.",
  projects: [
    {
      slug: "kora",
      title: "Kora Pay",
      category: "Fintech · App",
      description: "A rent-splitting app that makes paying flatmates feel like one tap.",
      image: "/work/kora.webp",
      span: 8,
      year: "2026",
    },
    {
      slug: "thali",
      title: "Thali & Co",
      category: "Brand · Web",
      description: "A warm identity and ordering site for a modern Kannadiga kitchen.",
      image: "/work/thali.webp",
      span: 4,
      year: "2026",
    },
    {
      slug: "fieldnote",
      title: "Fieldnote",
      category: "SaaS · Product",
      description: "Survey tooling for field teams, redesigned around offline-first flows.",
      image: "/work/fieldnote.webp",
      span: 4,
      year: "2025",
    },
    {
      slug: "aranya",
      title: "Aranya Retreats",
      category: "Hospitality · Web",
      description: "A booking site for forest stays that lifted direct bookings over OTAs.",
      image: "/work/aranya.webp",
      span: 8,
      year: "2025",
    },
    {
      slug: "mitti",
      title: "Mitti Studio",
      category: "E-commerce",
      description: "A headless store for hand-thrown ceramics with a tactile product page.",
      image: "/work/mitti.webp",
      span: 6,
      year: "2025",
    },
    {
      slug: "pulse",
      title: "Pulse Clinics",
      category: "Health · App",
      description: "Appointment booking and reports in one calm, accessible app.",
      image: "/work/pulse.webp",
      span: 6,
      year: "2025",
    },
    {
      slug: "orbit",
      title: "Orbit Freight",
      category: "Logistics · Dashboard",
      description: "Live shipment tracking that turned ten spreadsheets into one screen.",
      image: "/work/orbit.webp",
      span: 8,
      year: "2024",
    },
    {
      slug: "neel",
      title: "Studio Neel",
      category: "Architecture · Portfolio",
      description: "A quiet, image-first portfolio for an award-winning practice.",
      image: "/work/neel.webp",
      span: 4,
      year: "2024",
    },
    {
      slug: "brightpath",
      title: "Brightpath",
      category: "Edtech · Web App",
      description: "A learning platform for competitive-exam prep with streaks that stick.",
      image: "/work/brightpath.webp",
      span: 6,
      year: "2024",
    },
  ] satisfies Project[],
  more: { label: "More work", note: "Full case studies on request", href: "#contact" },
};

/* ───────── Services ───────── */
export const services = {
  eyebrow: "What we do",
  titleDark: "Everything digital,",
  titleMuted: "under one roof.",
  // `slug` links each row to its page under /services (see pricing.services).
  items: [
    {
      slug: "website-development",
      name: "Website development",
      description:
        "Custom Next.js websites, online stores and customer portals that load fast, work on every screen and are built to be found on Google.",
      image: "/work/aranya.webp",
      tags: ["Next.js", "Stores & portals", "SEO-ready"],
    },
    {
      slug: "social-media-management",
      name: "Social media management",
      description:
        "We plan the calendar, design and post the content, reply to comments and report every month, on Instagram, Facebook, LinkedIn and your Google profile.",
      image: "/work/kora.webp",
      tags: ["Content calendar", "Reels", "Replies & reporting"],
    },
    {
      slug: "social-media-creatives",
      name: "Social media creatives",
      description:
        "Posts, carousels and animated creatives in your brand style, delivered ready to post, with captions and a content calendar.",
      image: "/work/thali.webp",
      tags: ["Posts", "Carousels", "Animations"],
    },
    {
      slug: "digital-marketing",
      name: "Digital marketing",
      description:
        "Local and national SEO, Google Ads and Meta ads, set up with conversion tracking so you can see what each rupee brings in.",
      image: "/work/fieldnote.webp",
      tags: ["SEO", "Google Ads", "Meta ads"],
    },
    {
      slug: "website-maintenance",
      name: "Website maintenance",
      description:
        "Updates, backups, security checks and time set aside every month for changes, for sites we built and sites built by someone else.",
      image: "/work/pulse.webp",
      tags: ["Updates", "Backups", "Security"],
    },
    {
      slug: "all-in-one",
      name: "All-in-one packages",
      description:
        "Social media, SEO, ads and website care in one monthly plan, with one team accountable for all of it and 10% off a new website.",
      image: "/work/mitti.webp",
      tags: ["One team", "One monthly fee", "Website discount"],
    },
  ],
  growthLabel: "Plus add-ons",
  growth: ["Logo design", "Landing pages", "Copywriting", "Photo & video shoots", "Email & WhatsApp campaigns"],
};

/* ───────── Why us ───────── */
export const why = {
  eyebrow: "Why ITBIZone",
  titleMuted: "Less agency,",
  titleDark: "more partner.",
  body: "The way we work is built around one idea: you should always know what’s happening, who’s doing it, and why.",
  rows: [
    {
      icon: "user",
      title: "Senior people only",
      description: "You work directly with the people designing and building your product. No hand-offs to juniors after the pitch.",
    },
    {
      icon: "lock",
      title: "Fixed scope, fixed price",
      description: "Clear proposals with milestones and a firm number. Changes are priced up front, never sprung on you at invoice time.",
    },
    {
      icon: "bolt",
      title: "Built to perform",
      description:
        "Every page is tested for speed, accessibility and search before launch. We aim for 90+ Lighthouse, not just pretty mockups.",
    },
    {
      icon: "heart",
      title: "Here after launch",
      description:
        "30 to 90 days of free support after launch, then maintenance plans from ₹2,500 a month, so your site keeps improving instead of quietly ageing.",
    },
  ],
} as const;

/* ───────── Process ───────── */
export const process = {
  eyebrow: "How we work",
  titleMuted: "Four clear steps,",
  titleDark: "zero guesswork.",
  steps: [
    {
      title: "Discover",
      duration: "Week 1",
      description: "Workshops, audits and competitor research to agree on goals, audience and what success looks like.",
    },
    {
      title: "Design",
      duration: "Weeks 2–3",
      description: "Wireframes, then high-fidelity screens and prototypes you can click through before a line of code.",
    },
    {
      title: "Develop",
      duration: "Weeks 3–6",
      description: "Production build with weekly demos, a staging link you can share, and performance budgets enforced.",
    },
    {
      title: "Deliver",
      duration: "Week 6+",
      description: "QA, launch, analytics and a hand-over session, plus 30 days of support while you settle in.",
    },
  ],
  // PLACEHOLDER — replace with your real numbers, then set features.stats = true.
  stats: [
    { value: 6, suffix: "+", label: "Years designing & building" },
    { value: 80, suffix: "+", label: "Projects launched" },
    { value: 72, suffix: "%", label: "Clients who come back" },
  ],
};

/* ───────── Testimonials ───────── */
// PLACEHOLDER — sample quotes for layout only. Replace with real, attributable
// client testimonials (and real LinkedIn URLs, or "" for none), then set features.testimonials = true.
export const testimonials = {
  eyebrow: "Kind words",
  titleMuted: "Founders who",
  titleDark: "trust the process.",
  items: [
    {
      name: "Ananya Rao",
      role: "Co-founder, Kora Pay",
      quote:
        "They challenged our brief in the first call, and they were right. The app launched a week early and our onboarding drop-off halved.",
      linkedin: "#",
    },
    {
      name: "Rohan Mehta",
      role: "Head of Growth, Fieldnote",
      quote: "Rare to find a team that’s equally sharp in Figma and in code. The handover docs alone saved us a month.",
      linkedin: "#",
    },
    {
      name: "Priya Nair",
      role: "Owner, Aranya Retreats",
      quote: "Our new site finally looks like the place feels. Direct bookings went up and we stopped paying so much in OTA commission.",
      linkedin: "#",
    },
    {
      name: "Karthik S.",
      role: "Founder, Mitti Studio",
      quote: "Every product page feels handmade, just like the pottery. Customers literally email us about the website.",
      linkedin: "#",
    },
    {
      name: "Dr. Meera Iyer",
      role: "Director, Pulse Clinics",
      quote: "They made accessibility a priority without us asking. Our older patients book on their own now.",
      linkedin: "#",
    },
    {
      name: "Vikram Joshi",
      role: "CTO, Orbit Freight",
      quote: "Clean architecture, sensible choices, no gold-plating. Our engineers took over the codebase without a single panic.",
      linkedin: "#",
    },
    {
      name: "Sana Qureshi",
      role: "Principal, Studio Neel",
      quote: "Calm, thoughtful and fast. They understood that a portfolio should step back and let the work speak.",
      linkedin: "#",
    },
    {
      name: "Arjun Desai",
      role: "Founder, Brightpath",
      quote: "Weekly demos meant zero surprises. We always knew exactly where the project stood and what was next.",
      linkedin: "#",
    },
    {
      name: "Neha Kulkarni",
      role: "Marketing Lead, Thali & Co",
      quote: "The brand system is so complete our in-house designer can make new menus in minutes without breaking anything.",
      linkedin: "#",
    },
  ],
};

/* ───────── Pricing ───────── */
export type Tier = {
  name: string;
  audience: string;
  /** Price in INR, before 18% GST. */
  price: number;
  /** Monthly saving versus buying the same items separately. */
  saves?: number;
  /** Shown in place of `saves` when there is no saving figure. */
  perk?: string;
  featured?: boolean;
  highlights: string[];
};

export type PricedService = {
  id: string;
  /** Page at /services/[slug]; see servicePages. */
  slug: string;
  tab: string;
  summary: string;
  period: "a month" | "one-time";
  tiers: [Tier, Tier, Tier];
  terms: string[];
};

// Source: "ITBIZone - Services Pricing Card" PDF. Keep the two in step.
export const pricing = {
  eyebrow: "Transparent pricing",
  watermark: "PRICING",
  titleMuted: "Six services,",
  titleDark: "three sizes each.",
  intro: "Take one service, or let us manage everything. Each comes in three sizes, so you pay only for what you need.",
  note: "Prices are in Indian rupees and exclude 18% GST unless shown. Ad spend, domain and hosting are paid separately. Your written quotation confirms the final price and scope.",
  services: [
    {
      id: "all-in-one",
      slug: "all-in-one",
      tab: "All-in-one",
      summary: "Social media, SEO, ads and website care for one monthly fee.",
      period: "a month",
      tiers: [
        {
          name: "Starter",
          audience: "Local businesses",
          price: 35000,
          saves: 12500,
          highlights: [
            "10 posts, 2 carousels, 2 reels, 4 stories",
            "SEO for 10 local keywords, 1 blog article",
            "Google or Meta ads, up to ₹50,000 spend",
            "Website care with 1 hour of changes",
            "Monthly report",
          ],
        },
        {
          name: "Growth",
          audience: "Growing companies",
          price: 50000,
          saves: 41000,
          featured: true,
          highlights: [
            "12 posts, 4 carousels, 4 reels, 8 stories",
            "Comment replies once a workday",
            "SEO for 25 keywords, 2 blog articles",
            "Google and Meta ads, up to ₹1,00,000 spend",
            "Website care with 4 hours of changes",
            "Monthly report and 2 calls",
          ],
        },
        {
          name: "Premium",
          audience: "Established brands and online stores",
          price: 90000,
          saves: 64000,
          highlights: [
            "14 posts, 6 carousels, 8 reels, 15 stories",
            "Comment replies twice a workday",
            "SEO for 50 keywords, 4 blog articles",
            "Ads on both + retargeting, up to ₹2,00,000 spend",
            "2 email or WhatsApp campaigns",
            "Fortnightly reports and weekly calls",
          ],
        },
      ],
      terms: ["6-month minimum, then 30 days’ notice", "New website at 10% off", "Reels made from your footage"],
    },
    {
      id: "creatives",
      slug: "social-media-creatives",
      tab: "Creatives",
      summary: "Custom designs in your brand style, delivered ready to post. You handle the posting.",
      period: "a month",
      tiers: [
        {
          name: "Starter",
          audience: "New and local businesses",
          price: 15000,
          saves: 2000,
          highlights: [
            "12 creatives: 10 posts, 2 carousels",
            "Up to 2 festival posts",
            "Monthly topic list",
            "2 revision rounds, drafts in 3 working days",
            "WhatsApp support",
          ],
        },
        {
          name: "Growth",
          audience: "Brands posting five times a week",
          price: 26000,
          saves: 6800,
          featured: true,
          highlights: [
            "20 creatives: 14 posts, 4 carousels, 2 animated",
            "10 story-size versions",
            "Full content calendar",
            "Text, captions and hashtags written for you",
            "Drafts in 2 working days, 1 monthly call",
          ],
        },
        {
          name: "Premium",
          audience: "Brands posting daily or running campaigns",
          price: 45000,
          saves: 8600,
          highlights: [
            "30 creatives: 18 posts, 8 carousels, 4 animated",
            "18 story-size versions",
            "Calendar with campaign ideas",
            "3 revision rounds, source files included",
            "Priority WhatsApp, 2 monthly calls",
          ],
        },
      ],
      terms: ["3-month minimum, then 15 days’ notice", "Sized for Instagram, Facebook and LinkedIn", "Extra posts from ₹1,200"],
    },
    {
      id: "social-media",
      slug: "social-media-management",
      tab: "Social media",
      summary: "We plan, design, post and report, so your pages stay active without your time.",
      period: "a month",
      tiers: [
        {
          name: "Starter",
          audience: "Local businesses building a presence",
          price: 25000,
          saves: 5000,
          highlights: [
            "10 posts, 2 carousels, 2 reels, 4 stories",
            "Instagram and Facebook",
            "Monthly content calendar",
            "Captions, hashtags and posting",
            "Monthly summary",
          ],
        },
        {
          name: "Growth",
          audience: "Growing brands wanting reach and enquiries",
          price: 45000,
          saves: 5400,
          featured: true,
          highlights: [
            "12 posts, 4 carousels, 4 reels, 8 stories",
            "Instagram, Facebook, plus LinkedIn or Google profile",
            "Calendar with reel scripts",
            "Replies once each working day",
            "Quarterly competitor review",
            "Monthly report and 1 call",
          ],
        },
        {
          name: "Premium",
          audience: "Brands wanting content and ads together",
          price: 75000,
          saves: 16800,
          highlights: [
            "14 posts, 6 carousels, 8 reels, 15 stories",
            "Instagram, Facebook, LinkedIn and Google profile",
            "Replies twice each working day",
            "Meta ads: 2 campaigns, up to ₹50,000 spend",
            "Monthly competitor review",
            "Monthly report and 2 calls",
          ],
        },
      ],
      terms: ["3-month minimum, then 15 days’ notice", "You approve the calendar before we post", "Reels made from your footage"],
    },
    {
      id: "websites",
      slug: "website-development",
      tab: "Websites",
      summary: "Custom Next.js websites that load fast, work on every screen and are easy to find on Google.",
      period: "one-time",
      tiers: [
        {
          name: "Starter",
          audience: "New and local businesses",
          price: 35000,
          highlights: [
            "Up to 5 pages, custom design",
            "Contact form and WhatsApp button",
            "2 design revision rounds",
            "Delivered in 2 weeks",
            "30 days of free support",
          ],
        },
        {
          name: "Growth",
          audience: "Growing companies wanting leads",
          price: 75000,
          featured: true,
          highlights: [
            "Up to 12 pages, light animations",
            "Lead form with email alerts",
            "Admin panel and blog",
            "1 integration, such as CRM or booking",
            "Delivered in 4 weeks, 60 days of support",
          ],
        },
        {
          name: "Premium",
          audience: "Online stores and customer portals",
          price: 150000,
          highlights: [
            "Up to 20 pages, advanced animations",
            "Online store (100 products) or customer portal",
            "Admin panel and blog",
            "Up to 3 integrations",
            "Delivered in 8 weeks, 90 days of support",
          ],
        },
      ],
      terms: [
        "Paid 50% to start, 30% on design approval, 20% before launch",
        "SSL, basic SEO and Analytics in every package",
        "You own the design and code",
      ],
    },
    {
      id: "maintenance",
      slug: "website-maintenance",
      tab: "Maintenance",
      summary: "Keep your site updated, backed up and secure, with time set aside for changes.",
      period: "a month",
      tiers: [
        {
          name: "Basic",
          audience: "Small sites that change rarely",
          price: 2500,
          perk: "₹25,000 a year, 2 months free",
          highlights: [
            "1 hour of changes a month",
            "Monthly software updates",
            "Weekly backups",
            "Uptime, SSL and security checks",
            "Reply within 2 working days",
          ],
        },
        {
          name: "Standard",
          audience: "Active business sites",
          price: 6000,
          perk: "₹60,000 a year, 2 months free",
          featured: true,
          highlights: [
            "4 hours of changes a month",
            "Fortnightly updates, daily backups",
            "Monthly speed and form checks",
            "Monthly report",
            "Reply within 1 working day",
          ],
        },
        {
          name: "Premium",
          audience: "Online stores and portals",
          price: 14000,
          perk: "₹1,40,000 a year, 2 months free",
          highlights: [
            "10 hours of changes a month",
            "Weekly updates, daily backups",
            "Payment and order checks",
            "Monthly report and 1 call",
            "Reply within 4 working hours",
          ],
        },
      ],
      terms: ["Extra work at ₹1,000 an hour", "Unused hours don’t carry over", "₹5,000 audit for sites built elsewhere"],
    },
    {
      id: "marketing",
      slug: "digital-marketing",
      tab: "Marketing",
      summary: "SEO and paid ads, set up with conversion tracking so you can see what each rupee brings in.",
      period: "a month",
      tiers: [
        {
          name: "Starter",
          audience: "Local shops, clinics and services",
          price: 20000,
          saves: 4400,
          highlights: [
            "SEO for 10 local keywords",
            "1 blog article, 4 Google profile posts",
            "Google or Meta ads, up to 2 campaigns",
            "Up to ₹50,000 ad spend managed",
            "Conversion tracking, weekly optimisation",
            "Monthly report",
          ],
        },
        {
          name: "Growth",
          audience: "Growing businesses wanting steady leads",
          price: 40000,
          saves: 6800,
          featured: true,
          highlights: [
            "SEO for 25 keywords",
            "2 blog articles, 8 Google profile posts",
            "Google and Meta ads, up to 4 campaigns",
            "Up to ₹1,00,000 ad spend managed",
            "Quarterly competitor review",
            "Monthly report and 1 call",
          ],
        },
        {
          name: "Premium",
          audience: "Competitive markets and larger budgets",
          price: 75000,
          saves: 15600,
          highlights: [
            "SEO for 50 keywords",
            "4 blog articles, 12 Google profile posts",
            "Both platforms + retargeting, up to 8 campaigns",
            "Up to ₹2,00,000 ad spend managed",
            "2 email or WhatsApp campaigns",
            "Fortnightly reports and 2 calls",
          ],
        },
      ],
      terms: ["3-month minimum, then 15 days’ notice", "We advise 6 months for SEO", "Suggested ad spend from ₹25,000 a month"],
    },
  ] satisfies PricedService[],
};

/* ───────── Service pages (/services/[slug]) ───────── */
/** [label, Starter, Growth, Premium], with an optional "strong" flag for summary rows. */
export type CompareRow = [string, string, string, string] | [string, string, string, string, "strong"];

export type ServicePage = {
  slug: string;
  /** id of the matching entry in pricing.services (tiers, period, summary). */
  pricingId: string;
  name: string;
  h1: string;
  /** <title> without the "| ITBIZone" suffix; keep the whole title under ~60 characters. */
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  compare: CompareRow[];
  /** A second table, e.g. the all-in-one website discount. */
  secondary?: { title: string; intro: string; rows: CompareRow[] };
  notes?: { title: string; body: string }[];
  addOns?: [string, string][];
  everyPackage?: string;
  notIncluded?: string[];
  terms: string[];
};

// Transcribed from the "ITBIZone - Services Pricing Card" PDF, pages 3–13. Keep the two in step.
export const servicePages: ServicePage[] = [
  {
    slug: "website-development",
    pricingId: "websites",
    name: "Website development",
    h1: "Website development in Bengaluru",
    metaTitle: "Website Development in Bengaluru, from ₹35,000",
    metaDescription:
      "Custom Next.js websites, online stores and customer portals from ₹35,000. Fast, mobile-friendly and SEO-ready, delivered in 2 to 8 weeks by a Bengaluru team.",
    intro: [
      "We design and build custom websites with Next.js, so they load fast, work on every screen and are easy to find on Google. No templates: every package starts from your brand and your customers.",
      "Pick the size that fits today. Starter suits a new or local business, Growth adds lead forms, a blog and an admin panel, and Premium adds an online store or a customer portal.",
    ],
    compare: [
      ["Pages", "Up to 5", "Up to 12", "Up to 20"],
      ["Design", "Custom", "Custom, light animations", "Custom, advanced animations"],
      ["Contact form, WhatsApp button", "Included", "Included", "Included"],
      ["Lead form with email alerts", "–", "Included", "Included"],
      ["Admin panel and blog", "–", "Included", "Included"],
      ["Online store or customer portal", "–", "–", "One of the two"],
      ["Integrations, such as CRM or booking", "–", "1", "Up to 3"],
      ["Design revisions", "2 rounds", "3 rounds", "3 rounds"],
      ["Delivery", "2 weeks", "4 weeks", "8 weeks"],
      ["Free support after launch", "30 days", "60 days", "90 days"],
    ],
    notes: [
      { title: "Premium, with a store", body: "Up to 100 products, online payments and order management." },
      { title: "Premium, with a portal", body: "Customer login and online booking, managed from your admin panel." },
    ],
    addOns: [
      ["Extra page", "₹3,000"],
      ["Copywriting", "₹1,500 a page"],
      ["Extra integration", "₹8,000"],
      ["Extra language, up to 12 pages", "₹10,000"],
      ["Extra 50 products", "₹5,000"],
      ["Logo", "₹8,000"],
      ["Other work", "₹1,000 an hour"],
    ],
    everyPackage: "Mobile-friendly design, SSL, basic SEO, speed optimisation, Google Analytics, Search Console and launch.",
    notIncluded: ["Domain, hosting and email", "Paid plugins and payment gateway fees", "Stock images and photo shoots", "Monthly SEO", "Guaranteed rankings"],
    terms: [
      "50% to start, 30% on design approval and 20% before launch",
      "Delivery time starts once we have all your content",
      "You own the design and code after full payment",
    ],
  },
  {
    slug: "social-media-management",
    pricingId: "social-media",
    name: "Social media management",
    h1: "Social media management in Bengaluru",
    metaTitle: "Social Media Management in Bengaluru",
    metaDescription:
      "We plan, design, post, reply and report on Instagram, Facebook, LinkedIn and Google. Social media management packages from ₹25,000 a month.",
    intro: [
      "We plan the content calendar, design the posts, edit the reels, publish everything and reply to comments, so your pages stay active without taking your time.",
      "Every package includes profile setup, captions, hashtags and posting. Growth adds a third platform and daily replies, and Premium adds Meta ads management and monthly competitor reviews.",
    ],
    compare: [
      ["Total content pieces", "14", "20", "28", "strong"],
      ["Static posts", "10", "12", "14"],
      ["Carousels, up to 6 slides", "2", "4", "6"],
      ["Reels, up to 45 sec", "2", "4", "8"],
      ["Stories", "4", "8", "15"],
      ["Platforms", "Instagram, Facebook", "Instagram, Facebook, and LinkedIn or Google profile", "Instagram, Facebook, LinkedIn, Google profile"],
      ["Content calendar", "Monthly", "With reel scripts", "With reel scripts and campaigns"],
      ["Comment and message replies", "–", "Once each working day", "Twice each working day"],
      ["Competitor review", "–", "Quarterly", "Monthly"],
      ["Meta ads management", "Add-on", "Add-on", "2 campaigns, up to ₹50,000 spend"],
      ["Revisions per piece", "2 rounds", "2 rounds", "3 rounds"],
      ["Reporting", "Monthly summary", "Monthly report, 1 call", "Monthly report, 2 calls"],
      ["Price if bought separately", "₹30,000", "₹50,400", "₹91,800"],
      ["You save each month", "₹5,000", "₹5,400", "₹16,800", "strong"],
    ],
    addOns: [
      ["Extra static post", "₹1,200"],
      ["Extra carousel, up to 6 slides", "₹2,500"],
      ["Extra reel, up to 45 seconds", "₹4,000"],
      ["Extra platform", "₹4,000 a month"],
      ["Meta ads management, up to ₹50,000 spend", "₹10,000 a month"],
      ["Meta ads, spend above ₹50,000", "15% of the extra spend"],
      ["Half-day shoot in Bengaluru", "₹8,000"],
    ],
    everyPackage: "Profile setup and clean-up, captions, hashtags and posting. Reels are edited from footage you provide.",
    notIncluded: [
      "Ad spend, which you pay directly to Meta",
      "Shoots, models, influencers and travel",
      "Paid stock images, music and tools",
      "Website, SEO and logo work",
      "Guaranteed followers, leads or sales",
    ],
    terms: [
      "3-month minimum, then 15 days’ notice",
      "Payment is in advance each month",
      "You approve the calendar before we post",
      "Send footage, photos and offers 5 working days before the month starts",
      "Unused content doesn’t carry over",
      "You own your accounts, and the final content once paid for",
    ],
  },
  {
    slug: "social-media-creatives",
    pricingId: "creatives",
    name: "Social media creatives",
    h1: "Social media creatives and post design",
    metaTitle: "Social Media Post Design Packages, from ₹15,000",
    metaDescription:
      "Custom social media posts, carousels and animated creatives in your brand style, delivered ready to post. Packages from ₹15,000 a month.",
    intro: [
      "Custom designs in your brand style, delivered ready to post. You keep control of posting; we make sure every post looks like it came from the same brand.",
      "Files arrive as JPG, PNG or MP4, sized for Instagram, Facebook and LinkedIn. Growth and Premium also include the text, captions, hashtags and a full content calendar.",
    ],
    compare: [
      ["Total creatives", "12", "20", "30", "strong"],
      ["Static posts", "10", "14", "18"],
      ["Carousels, up to 6 slides", "2", "4", "8"],
      ["Animated posts, up to 15 sec", "–", "2", "4"],
      ["Story-size versions", "–", "10", "18"],
      ["Festival posts, within total", "Up to 2", "Up to 3", "Up to 5"],
      ["Content calendar", "Topic list", "Full calendar", "Calendar with campaign ideas"],
      ["Text on the creatives", "You provide", "Included", "Included"],
      ["Captions and hashtags", "–", "Included", "Included"],
      ["Revisions per creative", "2 rounds", "2 rounds", "3 rounds"],
      ["First drafts", "3 working days", "2 working days", "2 working days"],
      ["Support", "WhatsApp", "WhatsApp, 1 monthly call", "Priority WhatsApp, 2 monthly calls"],
      ["Source files", "Add-on", "Add-on", "Included"],
      ["Price if bought singly", "₹17,000", "₹32,800", "₹53,600"],
      ["You save each month", "₹2,000", "₹6,800", "₹8,600", "strong"],
    ],
    addOns: [
      ["Extra static post", "₹1,200"],
      ["Extra carousel, up to 6 slides", "₹2,500"],
      ["Extra animated post, up to 15 seconds", "₹3,000"],
      ["Extra resize", "₹250 each"],
      ["Extra revision round", "₹300 per creative"],
      ["Source files", "₹3,000 a month"],
      ["Delivery within 24 hours", "25% extra on that creative"],
    ],
    everyPackage: "Final JPG, PNG or MP4 files, sized for Instagram, Facebook and LinkedIn.",
    notIncluded: [
      "Posting and account management",
      "Ad management and ad spend",
      "Photo or video shoots",
      "Full reel editing",
      "Paid stock images and fonts",
      "Logo or brand identity design",
    ],
    terms: [
      "3-month minimum, then 15 days’ notice",
      "Payment is in advance each month",
      "Unused creatives don’t carry over",
      "Send your logo, photos and offers before the month starts",
      "A new concept after approval counts as a new creative",
      "You own the final designs once paid for",
    ],
  },
  {
    slug: "digital-marketing",
    pricingId: "marketing",
    name: "Digital marketing",
    h1: "Digital marketing in Bengaluru: SEO, Google Ads and Meta ads",
    metaTitle: "Digital Marketing in Bengaluru: SEO & Ads",
    metaDescription:
      "SEO, Google Ads and Meta ads with conversion tracking, so you see what each rupee brings in. Digital marketing packages from ₹20,000 a month in Bengaluru.",
    intro: [
      "SEO and paid ads, set up with conversion tracking so you can see what each rupee brings in. We fix your website’s SEO basics first, then write content, post to your Google profile and run your campaigns.",
      "Starter suits local shops, clinics and services. Growth runs Google and Meta together, and Premium adds retargeting and email or WhatsApp campaigns for competitive markets.",
    ],
    compare: [
      ["SEO keywords", "10, local", "25", "50"],
      ["SEO audit, website fixes", "Included", "Included", "Included"],
      ["Blog articles", "1", "2", "4"],
      ["Google profile posts", "4", "8", "12"],
      ["Ad platforms", "Google or Meta", "Google and Meta", "Both + retargeting"],
      ["Active campaigns", "Up to 2", "Up to 4", "Up to 8"],
      ["Ad spend managed", "Up to ₹50,000", "Up to ₹1,00,000", "Up to ₹2,00,000"],
      ["Static ad creatives", "2", "4", "8"],
      ["Email, WhatsApp campaigns", "–", "–", "2"],
      ["Conversion tracking", "Included", "Included", "Included"],
      ["Ad optimisation", "Weekly", "Weekly", "Weekly"],
      ["Competitor review", "–", "Quarterly", "Monthly"],
      ["Reporting", "Monthly report", "Monthly report, 1 call", "Fortnightly report, 2 calls"],
      ["Price if bought separately", "₹24,400", "₹46,800", "₹90,600"],
      ["You save each month", "₹4,400", "₹6,800", "₹15,600", "strong"],
    ],
    notes: [
      {
        title: "Planning your ad budget",
        body: "We suggest at least ₹25,000 a month in ad spend. You pay Google and Meta directly, and they add 18% GST.",
      },
    ],
    addOns: [
      ["Extra ad platform, up to ₹50,000 spend", "₹10,000 a month"],
      ["Ad spend above the package limit", "15% of the extra spend"],
      ["Extra 10 keywords", "₹6,000 a month"],
      ["Extra blog article", "₹2,000"],
      ["Extra static ad creative", "₹1,200"],
      ["Landing page", "₹10,000"],
      ["Extra email or WhatsApp campaign", "₹3,000"],
    ],
    notIncluded: [
      "Ad spend and the GST on it",
      "Social media posts and page management",
      "Website rebuilds",
      "Paid tools, and WhatsApp or email sending charges",
      "Guaranteed rankings, leads or sales",
    ],
    terms: [
      "3-month minimum, then 15 days’ notice",
      "We advise 6 months for SEO",
      "Payment is in advance each month",
      "You own the ad accounts and data",
      "If you also take Social Media Management Premium, we remove the duplicate Meta ads fee",
    ],
  },
  {
    slug: "website-maintenance",
    pricingId: "maintenance",
    name: "Website maintenance",
    h1: "Website maintenance plans",
    metaTitle: "Website Maintenance Plans, from ₹2,500 a Month",
    metaDescription:
      "Updates, backups, security checks, bug fixes and monthly hours for changes. Website maintenance from ₹2,500 a month, or 2 months free when paid yearly.",
    intro: [
      "Keep your site updated, backed up and secure, with time set aside every month for content and design changes.",
      "We look after sites we built and sites built by someone else. Pay yearly and you get two months free.",
    ],
    compare: [
      ["Yearly price, 2 months free", "₹25,000", "₹60,000", "₹1,40,000", "strong"],
      ["Yearly price with GST", "₹29,500", "₹70,800", "₹1,65,200"],
      ["Content and design changes", "1 hour a month", "4 hours a month", "10 hours a month"],
      ["Software updates", "Monthly", "Fortnightly", "Weekly"],
      ["Backups", "Weekly", "Daily", "Daily"],
      ["Uptime, SSL, security checks", "Included", "Included", "Included"],
      ["Bug fixes", "Included", "Included", "Included"],
      ["Speed and form checks", "–", "Monthly", "Monthly"],
      ["Payment and order checks", "–", "–", "Included"],
      ["Reporting", "–", "Monthly report", "Monthly report, 1 call"],
      ["Reply time", "2 working days", "1 working day", "4 working hours"],
    ],
    addOns: [
      ["Extra work", "₹1,000 an hour"],
      ["Audit for a site built by someone else", "₹5,000, one-time"],
    ],
    terms: [
      "Extra work costs ₹1,000 an hour",
      "Unused hours don’t carry over",
      "Sites built by someone else need a one-time ₹5,000 audit first",
    ],
  },
  {
    slug: "all-in-one",
    pricingId: "all-in-one",
    name: "All-in-one packages",
    h1: "All-in-one digital marketing packages",
    metaTitle: "All-in-One Social Media, SEO & Ads Packages",
    metaDescription:
      "Social media, SEO, Google and Meta ads and website care for one monthly fee, from ₹35,000 a month. Save up to ₹64,000 a month and get 10% off a new website.",
    intro: [
      "Social media, SEO, ads and website care, managed by one team for one monthly fee. Instead of four vendors who don’t talk to each other, you get one plan and one report.",
      "Each package costs less than buying the same services separately, and all-in-one clients get 10% off any new website.",
    ],
    compare: [
      ["Static posts", "10", "12", "14"],
      ["Carousels", "2", "4", "6"],
      ["Reels", "2", "4", "8"],
      ["Stories", "4", "8", "15"],
      ["Design, captions, posting", "Included", "Included", "Included"],
      ["Comment replies", "–", "Once a workday", "Twice a workday"],
      ["SEO keywords", "10, local", "25", "50"],
      ["Blog articles", "1", "2", "4"],
      ["Google profile posts", "4", "8", "12"],
      ["Ad platforms", "Google or Meta", "Google and Meta", "Both + retargeting"],
      ["Ad spend managed", "Up to ₹50,000", "Up to ₹1,00,000", "Up to ₹2,00,000"],
      ["Static ad creatives", "2", "4", "8"],
      ["Email, WhatsApp campaigns", "–", "–", "2"],
      ["Website updates, security", "Included", "Included", "Included"],
      ["Website changes", "1 hour", "4 hours", "10 hours"],
      ["Website backups", "Weekly", "Daily", "Daily"],
      ["Reporting", "Monthly report", "Monthly report, 2 calls", "Fortnightly report, weekly calls"],
      ["You save each month", "₹12,500", "₹41,000", "₹64,000", "strong"],
    ],
    secondary: {
      title: "Add a new website for 10% less",
      intro: "All-in-one clients get a discount on any website package. It is a one-time cost, on top of the monthly fee.",
      rows: [
        ["Normal price", "₹35,000", "₹75,000", "₹1,50,000"],
        ["All-in-one price", "₹31,500", "₹67,500", "₹1,35,000", "strong"],
        ["With 18% GST", "₹37,170", "₹79,650", "₹1,59,300"],
        ["Pages", "Up to 5", "Up to 12", "Up to 20"],
      ],
    },
    notes: [
      {
        title: "Already have a website?",
        body: "We can look after a site built by someone else. We check it first with a one-time audit, which costs ₹5,000.",
      },
      {
        title: "Need more in a busy month?",
        body: "Extra posts, reels, blogs, keywords and pages are charged at the add-on prices listed under each service.",
      },
    ],
    notIncluded: [
      "Ad spend and the GST on it",
      "Domain, hosting, email and paid tools",
      "Photo and video shoots, ₹8,000 per half day in Bengaluru",
      "Influencers, paid stock images and logo design",
      "Guaranteed followers, rankings, leads or sales",
    ],
    terms: [
      "6-month minimum, then 30 days’ notice",
      "Monthly fee is paid in advance",
      "Website is paid 50% to start, 30% on design approval and 20% before launch",
      "Leaving before 6 months means repaying the website discount",
      "Reels are made from footage you provide",
      "You own all accounts, and the content, design and code once paid for",
    ],
  },
];

export const getServicePage = (slug: string) => servicePages.find((s) => s.slug === slug);
export const getPricedService = (id: string) => pricing.services.find((s) => s.id === id)!;

/* ───────── FAQ ───────── */
export const faq = {
  eyebrow: "Good questions",
  titleMuted: "Before you",
  titleDark: "ask.",
  items: [
    {
      q: "How long does a typical project take?",
      a: "Websites take 2 weeks (Starter), 4 weeks (Growth) or 8 weeks (Premium), counted from when we have all your content. Monthly services start in the first week after you confirm. You’ll get a dated timeline with your quotation.",
    },
    {
      q: "What do you need from me to get started?",
      a: "A short brief or a 15-minute call, any existing brand assets, and a rough idea of goals and budget. We’ll send a written quotation, priced item by item, that holds for 30 days.",
    },
    {
      q: "Where is your office?",
      a: `We’re at ${brand.address.street}, ${brand.city} ${brand.address.postalCode}, open ${brand.hours.label}. Visits are by appointment, so call or WhatsApp us first.`,
    },
    {
      q: "Do you work with clients outside India?",
      a: "Yes. Our office is in Bengaluru, but websites, creatives and ads work the same for clients anywhere. We work async-first with overlap hours for calls. Shoots are available in Bengaluru only.",
    },
    {
      q: "Who owns the design and the code?",
      a: "You do. Once the final invoice is paid, all source files, code repositories and licences transfer to you in full.",
    },
    {
      q: "Can you work with our existing brand or website?",
      a: "Yes. We can work with your existing brand, and look after or rebuild a site built by someone else while keeping your SEO rankings and content intact. Sites built elsewhere start with a one-time ₹5,000 audit.",
    },
    {
      q: "How do payments work?",
      a: "Websites are paid 50% to start, 30% on design approval and 20% before launch. Monthly services are billed in advance. We accept bank transfer, UPI and cards.",
    },
  ],
  card: {
    title: "Book a 15-minute intro call",
    body: "Talk through your idea with the founder. No pitch deck, no pressure, just a straight answer on whether we’re a fit.",
    cta: "Start a Project",
    whatsappLabel: "Prefer WhatsApp?",
  },
};

/* ───────── Footer ───────── */
export const footer = {
  lineMuted: "Got an idea worth building?",
  lineDark: "Let’s lay the first zone.",
  cta: "Contact us",
  // Add your real profile URLs. Empty ones are not shown, and filled ones also feed `sameAs`
  // in the schema (app/layout.tsx), which helps Google and AI tools link the profiles to you.
  socials: [
    { label: "Instagram", href: "" },
    { label: "LinkedIn", href: "" },
    { label: "Facebook", href: "" },
    { label: "Behance", href: "" },
    { label: "Google Business Profile", href: "" },
  ],
};
