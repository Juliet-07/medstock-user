import { useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  AI_FEATURE,
  CONTACT_EMAIL,
  trialDays,
  yearlySavingsLabel,
  type Billing,
  type Currency,
  type PublicPlan,
} from "./plans";
import { usePlans } from "./usePlans";

function Toggle<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex rounded-full border bg-card p-1"
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            value === o.value
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function money(amount: number, currency: Currency) {
  const n = amount.toLocaleString("en-US");
  return currency === "usd" ? `$${n}` : `RWF ${n}`;
}

/** Price per month to show. Yearly plans are shown as their monthly equivalent. */
function perMonth(plan: PublicPlan, currency: Currency, billing: Billing) {
  const { monthly, yearly } = plan.pricing[currency];
  if (billing === "monthly") return monthly;
  const step = currency === "rwf" ? 100 : 1;
  return Math.round(yearly / 12 / step) * step;
}

function PlanCard({
  plan,
  currency,
  billing,
}: {
  plan: PublicPlan;
  currency: Currency;
  billing: Billing;
}) {
  const dark = plan.highlighted;
  const muted = dark ? "text-white/60" : "text-muted-foreground";
  const monthly = perMonth(plan, currency, billing);
  const yearlyTotal = plan.pricing[currency].yearly;

  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl border p-6",
        dark
          ? "border-transparent bg-ink text-white shadow-elevated lg:-my-4 lg:py-10"
          : "bg-card shadow-card",
        plan.isTrial && "border-dashed",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-landing text-xl font-bold">{plan.name}</h3>
        {dark && (
          <span className="rounded-full bg-warning px-3 py-1 text-xs font-semibold text-warning-foreground">
            Most popular
          </span>
        )}
      </div>
      <p
        className={cn(
          "mt-2 min-h-[2.5rem] text-sm",
          dark ? "text-white/65" : "text-muted-foreground",
        )}
      >
        {plan.tagline}
      </p>

      <div className="mt-5 min-h-[5.25rem]">
        {plan.isTrial ? (
          <>
            <p className="font-landing text-3xl font-extrabold tracking-tight">
              {plan.trialDays} days free
            </p>
            <p className={cn("mt-1 text-sm", muted)}>
              No payment details needed.
            </p>
          </>
        ) : plan.isCustom || monthly <= 0 ? (
          <>
            <p className="font-landing text-3xl font-extrabold tracking-tight">
              Let's talk
            </p>
            <p className={cn("mt-1 text-sm", muted)}>
              Priced for the size of your group.
            </p>
          </>
        ) : (
          <>
            <p className="font-landing text-3xl font-extrabold tracking-tight tabular-nums">
              {money(monthly, currency)}
              <span className={cn("ml-1.5 text-sm font-medium", muted)}>
                / month
              </span>
            </p>
            <p className={cn("mt-1 text-sm", muted)}>
              {billing === "yearly" && yearlyTotal
                ? `Billed ${money(yearlyTotal, currency)} each year`
                : "Billed monthly"}
            </p>
          </>
        )}
      </div>

      <Button
        asChild
        size="lg"
        variant={dark ? "warning" : "outline"}
        className="mt-5 w-full font-semibold"
      >
        <Link to={plan.isTrial ? "/signup" : `/signup?plan=${plan.slug}`}>
          {plan.isTrial || !plan.isCustom
            ? "Start free trial"
            : "Start free trial, then talk to us"}
        </Link>
      </Button>

      <ul className="mt-6 space-y-3 text-sm">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-3">
            <Check
              className={cn(
                "mt-0.5 size-4 shrink-0",
                dark ? "text-warning" : "text-success",
              )}
              aria-hidden
            />
            <span className={f === AI_FEATURE ? "font-semibold" : undefined}>
              {f}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Pricing() {
  const { plans, isLoading } = usePlans();
  const [currency, setCurrency] = useState<Currency>("usd");
  const [billing, setBilling] = useState<Billing>("monthly");
  const savings = yearlySavingsLabel(plans);

  return (
    <section id="pricing" className="scroll-mt-16 bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        <div className="max-w-2xl">
          <h2 className="font-landing text-3xl font-extrabold tracking-tight sm:text-4xl">
            Start free. Pick a plan when you are ready.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {plans.some((p) => p.isTrial)
              ? `Every pharmacy gets ${trialDays(plans)} days to try MedStock AI with its own team. `
              : "Every pharmacy starts with a free trial. "}
            Every plan includes AI-enhanced forecasting.
          </p>
        </div>

        {plans.length === 0 ? (
          <div className="mt-12 max-w-2xl rounded-2xl border border-dashed bg-card p-8">
            {isLoading ? (
              <p className="text-muted-foreground" role="status">
                Loading plans…
              </p>
            ) : (
              <>
                <h3 className="font-landing text-xl font-bold">
                  Pricing is being finalised
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Start your free trial now. We will show you the plans before
                  it ends, or write to{" "}
                  <a
                    className="font-medium text-primary hover:underline"
                    href={`mailto:${CONTACT_EMAIL}`}
                  >
                    {CONTACT_EMAIL}
                  </a>{" "}
                  and we will talk you through them.
                </p>
                <Button
                  asChild
                  size="lg"
                  variant="warning"
                  className="mt-5 font-semibold"
                >
                  <Link to="/signup">Start free trial</Link>
                </Button>
              </>
            )}
          </div>
        ) : (
          <>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              {savings && (
                <Toggle<Billing>
                  label="Billing period"
                  value={billing}
                  onChange={setBilling}
                  options={[
                    { value: "monthly", label: "Monthly" },
                    { value: "yearly", label: `Yearly · ${savings}` },
                  ]}
                />
              )}
              <Toggle<Currency>
                label="Currency"
                value={currency}
                onChange={setCurrency}
                options={[
                  { value: "usd", label: "USD" },
                  { value: "rwf", label: "RWF" },
                ]}
              />
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {plans.map((p) => (
                <PlanCard
                  key={p.id}
                  plan={p}
                  currency={currency}
                  billing={billing}
                />
              ))}
            </div>
          </>
        )}

        <p className="mt-10 max-w-2xl text-sm text-muted-foreground">
          No card needed. When you choose a plan we email you an invoice, and
          your plan changes once our team confirms your payment. Prices exclude
          any applicable taxes.
        </p>
      </div>
    </section>
  );
}
