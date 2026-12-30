/**
 * Real client projects, as published on ITBIZone's previous site. Features are listed as
 * shipped; no results or metrics are claimed because none were published.
 */
export type CaseStudy = {
  id: string;
  client: string;
  industry: string;
  url: string;
  line: string;
  brief: string;
  shipped: string[];
  stack: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "opencredit",
    client: "OpenCredit",
    industry: "Fintech",
    url: "https://opencredit.in",
    line: "A lending website where the calculator does the selling.",
    brief:
      "Borrowers want one answer first: what will this cost me each month? A brochure site sends them elsewhere to find out, and most don’t come back.",
    shipped: [
      "EMI calculator as the main interaction, not a utility page",
      "Eight credit products compared across 60+ banks and NBFCs on one screen",
      "Application capture with validation, routed straight to the team",
      "CIBIL correction service with its own flow",
      "Payment breakdown and downloadable amortisation schedule",
      "Admin dashboard for the team handling applications",
    ],
    stack: ["Next.js", "Admin dashboard", "EMI engine"],
  },
  {
    id: "right-assets-management",
    client: "Right Assets Management",
    industry: "Financial, property and legal services",
    url: "https://rightassetsmanagement.com",
    line: "Three different businesses, one website that serves all of them.",
    brief:
      "One firm sells across finance, property and legal services. A flat list of services gave three very different visitors the same confusing journey.",
    shipped: [
      "Forty-eight services grouped into Financial, Realty and Legal",
      "Live NIFTY, SENSEX, BANK NIFTY and MIDCAP data with top NSE stocks",
      "Five calculators: SIP, loan EMI, FD maturity, insurance premium and rental yield",
      "Consultation booking by phone, video or in person",
      "Client accounts for tracking enquiries and downloading guides",
    ],
    stack: ["Next.js", "Supabase", "Recharts", "React PDF"],
  },
];

export const getCaseStudy = (id: string) => caseStudies.find((c) => c.id === id);
