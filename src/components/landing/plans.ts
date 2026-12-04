/**
 * Pricing and plan details for the landing page. Everything the pricing section
 * shows comes from this file, so you can change a price or a limit here and nowhere else.
 *
 * Prices are proposals, set against an exchange rate of about 1 USD = 1,474 RWF
 * (Wise mid-market rate, December 2026). Plan limits are NOT enforced by the backend yet.
 */

// TODO: replace with the real contact address before publishing.
export const CONTACT_EMAIL = "hello@medstock.ai";

export type Currency = "usd" | "rwf";
export type Billing = "monthly" | "yearly";

export interface PlanFeature {
  text: string;
  /** Shown with a "Soon" tag. Use it for anything not built yet. */
  soon?: boolean;
}

export interface Plan {
  id: "starter" | "professional" | "network";
  name: string;
  tagline: string;
  /** null means "talk to us" */
  price: Record<Currency, Record<Billing, number>> | null;
  highlighted?: boolean;
  cta: string;
  features: PlanFeature[];
}

/** Yearly billing = 10 months for the price of 12 (two months free). */
export const YEARLY_DISCOUNT_LABEL = "2 months free";

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For a single pharmacy getting its stock under control.",
    price: {
      usd: { monthly: 19, yearly: 190 },
      rwf: { monthly: 28000, yearly: 280000 },
    },
    cta: "Request access",
    features: [
      { text: "1 pharmacy" },
      { text: "Up to 3 staff accounts" },
      { text: "Up to 300 medicines" },
      { text: "Approval workflow for new medicines" },
      { text: "All six alert types" },
      { text: "Fast and slow mover analytics" },
      { text: "Email support" },
    ],
  },
  {
    id: "professional",
    name: "Professional",
    tagline: "For busy pharmacies that depend on accurate stock.",
    price: {
      usd: { monthly: 49, yearly: 490 },
      rwf: { monthly: 72000, yearly: 720000 },
    },
    highlighted: true,
    cta: "Request access",
    features: [
      { text: "Everything in Starter" },
      { text: "Up to 15 staff accounts" },
      { text: "Unlimited medicines" },
      { text: "Demand forecasting with reorder advice" },
      { text: "Full stock movement history" },
      { text: "Priority support" },
      { text: "AI-enhanced forecasting", soon: true },
    ],
  },
  {
    id: "network",
    name: "Network",
    tagline: "For groups of pharmacies and clinics.",
    price: null,
    cta: "Talk to us",
    features: [
      { text: "Everything in Professional" },
      { text: "Unlimited staff accounts" },
      { text: "Guided onboarding and staff training" },
      { text: "A dedicated support contact" },
      { text: "Multi-branch management", soon: true },
      { text: "API and integrations", soon: true },
    ],
  },
];
