export type Currency = "usd" | "rwf";
export type BillingCycle = "MONTHLY" | "YEARLY";

export interface Limits {
  maxStaff: number | null;
  maxBranches: number | null;
  maxMedicines: number | null;
}

export interface Plan {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description?: string;
  isTrial: boolean;
  isCustom: boolean;
  trialDays: number | null;
  pricing: Record<Currency, { monthly: number; yearly: number }>;
  limits: Limits;
  features: string[];
  highlighted: boolean;
}

export interface SubscriptionSummary {
  status: "TRIAL" | "ACTIVE" | "EXPIRED";
  locked: boolean;
  isTrial: boolean;
  plan: Plan;
  billingCycle: BillingCycle | null;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  daysLeft: number;
  limits: Limits;
  usage: { staff: number; branches: number; medicines: number };
  intendedPlan: Plan | null;
  networkQuote: { message?: string; staff?: number; branches?: number; requestedAt: string } | null;
}

export interface Invoice {
  id: string;
  number: string;
  planId?: string;
  planName: string;
  billingCycle: BillingCycle;
  currency: "USD" | "RWF";
  amount: number;
  status: "PENDING" | "PAID" | "REJECTED" | "CANCELLED";
  paymentMethod: string | null;
  paymentReference: string | null;
  paymentReferenceAt: string | null;
  rejectionReason: string | null;
  issuedAt: string;
  paidAt: string | null;
}

export interface AppNotification {
  id: string;
  type: string;
  title: string;
  message: string;
  link?: string;
  read: boolean;
  createdAt: string;
}

export const SUBSCRIPTION_LOCKED_EVENT = "medstock:subscription-locked";

/** Accepts "usd"/"rwf" (plan pricing keys) or "USD"/"RWF" (invoices). */
export function formatMoney(amount: number, currency: string) {
  const n = amount.toLocaleString("en-US");
  return currency.toLowerCase() === "usd" ? `$${n}` : `RWF ${n}`;
}

export function formatDate(iso: string | null | undefined) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function formatRelative(iso: string) {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`;
  return formatDate(iso);
}

export function daysLeftText(daysLeft: number) {
  if (daysLeft <= 0) return "ends today";
  return `${daysLeft} day${daysLeft === 1 ? "" : "s"} left`;
}

/** "5 staff accounts" style text for a limit. null means no limit. */
export function limitText(limit: number | null, singular: string, plural: string) {
  if (limit === null) return `Unlimited ${plural}`;
  return `${limit} ${limit === 1 ? singular : plural}`;
}

/** Price shown for a plan, per billing cycle. */
export function planPrice(plan: Plan, currency: Currency, cycle: BillingCycle) {
  const p = plan.pricing[currency];
  return cycle === "MONTHLY" ? p.monthly : p.yearly;
}
