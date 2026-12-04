/**
 * Plan types and helpers for the website pricing section and the sign-up form.
 *
 * Plans come only from the API (GET /plans). The super admin creates them on the Plans page,
 * so there are none until then, and nothing here pretends otherwise.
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

/** One line about the free trial, built from the trial plan the super admin created. */
export function trialSummary(plans: PublicPlan[]): string {
  const trial = plans.find((p) => p.isTrial);
  if (!trial) return "Start with a free trial. No payment details.";
  const parts = [`${trial.trialDays ?? 14} days`];
  if (trial.limits.maxStaff !== null)
    parts.push(`up to ${trial.limits.maxStaff} staff accounts`);
  if (trial.limits.maxBranches !== null)
    parts.push(
      `${trial.limits.maxBranches} branch${trial.limits.maxBranches === 1 ? "" : "es"}`,
    );
  const text =
    parts.length > 2
      ? `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`
      : parts.join(", ");
  return `${text}. No payment details.`;
}

/** Length of the free trial in days, from the trial plan. */
export function trialDays(plans: PublicPlan[]): number {
  return plans.find((p) => p.isTrial)?.trialDays ?? 14;
}
