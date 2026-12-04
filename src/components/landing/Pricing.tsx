import { useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CONTACT_EMAIL, YEARLY_DISCOUNT_LABEL, plans, type Billing, type Currency, type Plan } from "./plans";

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
    <div role="group" aria-label={label} className="inline-flex rounded-full border bg-card p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            value === o.value ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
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
function perMonth(plan: Plan, currency: Currency, billing: Billing) {
  if (!plan.price) return null;
  const { monthly, yearly } = plan.price[currency];
  if (billing === "monthly") return monthly;
  const step = currency === "rwf" ? 100 : 1;
  return Math.round(yearly / 12 / step) * step;
}

function PlanCard({ plan, currency, billing }: { plan: Plan; currency: Currency; billing: Billing }) {
  const dark = plan.highlighted;
  const monthly = perMonth(plan, currency, billing);
  const yearlyTotal = plan.price?.[currency].yearly;

  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl border p-7",
        dark
          ? "border-transparent bg-[hsl(204_56%_12%)] text-white shadow-elevated lg:-my-4 lg:py-11"
          : "bg-card shadow-card",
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
      <p className={cn("mt-2 text-sm", dark ? "text-white/65" : "text-muted-foreground")}>{plan.tagline}</p>

      <div className="mt-6 min-h-[5.5rem]">
        {monthly !== null ? (
          <>
            <p className="font-landing text-4xl font-extrabold tracking-tight tabular-nums">
              {money(monthly, currency)}
              <span className={cn("ml-1.5 text-base font-medium", dark ? "text-white/60" : "text-muted-foreground")}>
                / month
              </span>
            </p>
            <p className={cn("mt-1 text-sm", dark ? "text-white/60" : "text-muted-foreground")}>
              {billing === "yearly" && yearlyTotal
                ? `Billed ${money(yearlyTotal, currency)} each year`
                : "Billed monthly"}
            </p>
          </>
        ) : (
          <>
            <p className="font-landing text-4xl font-extrabold tracking-tight">Let's talk</p>
            <p className="mt-1 text-sm text-muted-foreground">Pricing based on the size of your group.</p>
          </>
        )}
      </div>

      <Button
        asChild
        size="lg"
        variant={dark ? "warning" : "outline"}
        className="mt-6 w-full font-semibold"
      >
        {plan.price ? (
          <Link to="/signup">{plan.cta}</Link>
        ) : (
          <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("MedStock AI Network plan")}`}>{plan.cta}</a>
        )}
      </Button>

      <ul className="mt-7 space-y-3 text-sm">
        {plan.features.map((f) => (
          <li key={f.text} className="flex gap-3">
            <Check className={cn("mt-0.5 size-4 shrink-0", dark ? "text-warning" : "text-success")} aria-hidden />
            <span>
              {f.text}
              {f.soon && (
                <span
                  className={cn(
                    "ml-2 rounded-full border px-2 py-0.5 text-[11px] font-medium",
                    dark ? "border-white/25 text-white/75" : "text-muted-foreground",
                  )}
                >
                  Soon
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Pricing() {
  const [currency, setCurrency] = useState<Currency>("usd");
  const [billing, setBilling] = useState<Billing>("monthly");

  return (
    <section id="pricing" className="scroll-mt-16 bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        <div className="max-w-2xl">
          <h2 className="font-landing text-3xl font-extrabold tracking-tight sm:text-4xl">
            Simple pricing that grows with your pharmacy
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Start with one pharmacy and a small team. Move up when you need more people, more
            medicines or forecasting.
          </p>
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Toggle<Billing>
            label="Billing period"
            value={billing}
            onChange={setBilling}
            options={[
              { value: "monthly", label: "Monthly" },
              { value: "yearly", label: `Yearly · ${YEARLY_DISCOUNT_LABEL}` },
            ]}
          />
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

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <PlanCard key={p.id} plan={p} currency={currency} billing={billing} />
          ))}
        </div>

        <p className="mt-10 max-w-2xl text-sm text-muted-foreground">
          Requesting access is free. We confirm your plan with you during onboarding. Prices exclude
          any applicable taxes.
        </p>
      </div>
    </section>
  );
}
