/**
 * Plan details for the website pricing section and the sign-up form.
 *
 * The real plans come from the API (GET /plans), which the super admin edits from the
 * Plans page. The list below is only a fallback, shown if the API can not be reached.
 * Keep it in step with the default plans in the backend (default-plans.ts).
 */

// TODO: replace with the real contact address before publishing.
export const CONTACT_EMAIL = "hello@medstock.ai";

export type Currency = "usd" | "rwf";
export type Billing = "monthly" | "yearly";

export const AI_FEATURE = "AI-enhanced forecasting";

export interface PublicPlan {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  isTrial: boolean;
  isCustom: boolean;
  trialDays: number | null;
  pricing: Record<Currency, Record<Billing, number>>;
  limits: {
    maxStaff: number | null;
    maxBranches: number | null;
    maxMedicines: number | null;
  };
  features: string[];
  highlighted: boolean;
}

const free = { usd: { monthly: 0, yearly: 0 }, rwf: { monthly: 0, yearly: 0 } };

export const fallbackPlans: PublicPlan[] = [
  {
    id: "free-trial",
    name: "Free trial",
    slug: "free-trial",
    tagline: "Try everything for 14 days. No payment needed.",
    isTrial: true,
    isCustom: false,
    trialDays: 14,
    pricing: free,
    limits: { maxStaff: 5, maxBranches: 2, maxMedicines: null },
    features: [
      AI_FEATURE,
      "14 days, no payment details",
      "Up to 5 staff accounts",
      "Up to 2 branches",
      "Unlimited medicines",
      "Alerts, analytics and approvals",
    ],
    highlighted: false,
  },
  {
    id: "starter",
    name: "Starter",
    slug: "starter",
    tagline: "For a single pharmacy getting its stock under control.",
    isTrial: false,
    isCustom: false,
    trialDays: null,
    pricing: {
      usd: { monthly: 19, yearly: 190 },
      rwf: { monthly: 28000, yearly: 280000 },
    },
    limits: { maxStaff: 3, maxBranches: 1, maxMedicines: 300 },
    features: [
      AI_FEATURE,
      "1 branch",
      "Up to 3 staff accounts",
      "Up to 300 medicines",
      "Approval workflow for new medicines",
      "All six alert types",
      "Fast and slow mover analytics",
      "Email support",
    ],
    highlighted: false,
  },
  {
    id: "professional",
    name: "Professional",
    slug: "professional",
    tagline: "For busy pharmacies that depend on accurate stock.",
    isTrial: false,
    isCustom: false,
    trialDays: null,
    pricing: {
      usd: { monthly: 49, yearly: 490 },
      rwf: { monthly: 72000, yearly: 720000 },
    },
    limits: { maxStaff: 10, maxBranches: 2, maxMedicines: null },
    features: [
      AI_FEATURE,
      "Everything in Starter",
      "Up to 10 staff accounts",
      "Up to 2 branches",
      "Unlimited medicines",
      "Demand forecasting with reorder advice",
      "Full stock movement history",
      "Priority support",
    ],
    highlighted: true,
  },
  {
    id: "network",
    name: "Network",
    slug: "network",
    tagline: "For groups of pharmacies and clinics.",
    isTrial: false,
    isCustom: true,
    trialDays: null,
    pricing: free,
    limits: { maxStaff: null, maxBranches: null, maxMedicines: null },
    features: [
      AI_FEATURE,
      "Everything in Professional",
      "Staff and branches sized to your group",
      "Guided onboarding and staff training",
      "A dedicated support contact",
    ],
    highlighted: false,
  },
];

/** "2 months free" when yearly billing is cheaper than twelve months, otherwise null. */
export function yearlySavingsLabel(plans: PublicPlan[]): string | null {
  const priced = plans.filter(
    (p) => !p.isTrial && !p.isCustom && p.pricing.usd.monthly > 0,
  );
  if (!priced.length) return null;
  const monthsFree = Math.min(
    ...priced.map((p) =>
      Math.round(12 - p.pricing.usd.yearly / p.pricing.usd.monthly),
    ),
  );
  return monthsFree > 0 ? `${monthsFree} months free` : null;
}
