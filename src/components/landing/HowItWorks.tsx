import { useState } from "react";
import { BellRing, CheckCircle2, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    title: "Request access",
    text: "Send your pharmacy and manager details. Our team reviews the request, then emails your manager a temporary password. Your 14-day free trial starts then.",
  },
  {
    title: "Add your team",
    text: "Your manager creates staff accounts for the pharmacy. Each person signs in to their own workspace.",
  },
  {
    title: "Run your stock",
    text: "Staff submit medicines and record stock in and out. Managers approve entries, set stock levels and act on alerts.",
  },
];

function StepOne() {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border bg-card p-4 shadow-card">
        <div className="flex items-center justify-between gap-3">
          <p className="font-semibold">Sample Pharmacy</p>
          <span className="rounded-full bg-success/15 px-2.5 py-0.5 text-xs font-medium text-[hsl(152_60%_24%)]">
            Approved
          </span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          Kigali · Registration reviewed by the MedStock team
        </p>
      </div>
      <div className="flex gap-3 rounded-lg border bg-card p-4 shadow-card">
        <Mail className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
        <div>
          <p className="text-sm font-semibold">
            Your pharmacy manager account has been approved
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Sign in with your temporary password, then choose a new one.
          </p>
        </div>
      </div>
    </div>
  );
}

function StepTwo() {
  const team = [
    { name: "Aline M.", role: "Staff" },
    { name: "Eric N.", role: "Staff" },
    { name: "Grace U.", role: "Staff" },
  ];
  return (
    <ul className="divide-y rounded-lg border bg-card shadow-card">
      {team.map((t) => (
        <li
          key={t.name}
          className="flex items-center justify-between gap-3 px-4 py-3"
        >
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
              {t.name[0]}
            </span>
            <div>
              <p className="text-sm font-semibold">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.role}</p>
            </div>
          </div>
          <span className="rounded-full bg-success/15 px-2.5 py-0.5 text-xs font-medium text-[hsl(152_60%_24%)]">
            Active
          </span>
        </li>
      ))}
    </ul>
  );
}

function StepThree() {
  const feed = [
    {
      icon: CheckCircle2,
      text: "Aline recorded 200 Paracetamol 500mg received from a supplier.",
      tone: "text-success",
    },
    {
      icon: CheckCircle2,
      text: "Eric submitted Cetirizine 10mg for approval.",
      tone: "text-primary",
    },
    {
      icon: CheckCircle2,
      text: "You approved Cetirizine 10mg.",
      tone: "text-success",
    },
    {
      icon: BellRing,
      text: "Amoxicillin 250mg is below its minimum of 25 capsules.",
      tone: "text-warning",
    },
  ];
  return (
    <ul className="space-y-3">
      {feed.map((f, i) => (
        <li
          key={i}
          className="flex gap-3 rounded-lg border bg-card p-3.5 shadow-card"
        >
          <f.icon
            className={cn("mt-0.5 size-4 shrink-0", f.tone)}
            aria-hidden
          />
          <p className="text-sm leading-snug">{f.text}</p>
        </li>
      ))}
    </ul>
  );
}

const visuals = [StepOne, StepTwo, StepThree];

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const Visual = visuals[active];

  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 bg-secondary/50 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        <div className="max-w-2xl">
          <h2 className="font-landing text-3xl font-extrabold tracking-tight sm:text-4xl">
            Up and running in three steps
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Select a step to see what your team will see.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div role="tablist" aria-label="Steps" className="space-y-3">
            {steps.map((s, i) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                id={`step-tab-${i}`}
                aria-selected={active === i}
                aria-controls="step-panel"
                onClick={() => setActive(i)}
                className={cn(
                  "flex w-full gap-4 rounded-xl border p-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  active === i
                    ? "border-primary/40 bg-card shadow-card"
                    : "border-transparent hover:bg-card/60",
                )}
              >
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors",
                    active === i
                      ? "bg-primary text-primary-foreground"
                      : "bg-primary/10 text-primary",
                  )}
                >
                  {i + 1}
                </span>
                <span>
                  <span className="block font-landing text-lg font-bold">
                    {s.title}
                  </span>
                  <span
                    className={cn(
                      "mt-1 block text-sm leading-relaxed text-muted-foreground",
                      active !== i && "hidden sm:block",
                    )}
                  >
                    {s.text}
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div
            id="step-panel"
            role="tabpanel"
            aria-labelledby={`step-tab-${active}`}
            className="rounded-2xl border bg-background/70 p-5 sm:p-7 lg:self-start"
          >
            <Visual />
            <p className="mt-4 text-xs text-muted-foreground">Sample data</p>
          </div>
        </div>
      </div>
    </section>
  );
}
