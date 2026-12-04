import { useState } from "react";
import { cn } from "@/lib/utils";

type Level = "critical" | "high" | "medium" | "low";

// Severity levels match how the app ranks alerts.
const alertTypes: {
  id: string;
  label: string;
  level: Level;
  severityText: string;
  message: string;
  fires: string;
  next: string;
}[] = [
  {
    id: "out",
    label: "Out of stock",
    level: "critical",
    severityText: "Critical",
    message: "Amoxicillin 250mg is out of stock.",
    fires: "Stock reaches zero.",
    next: "Record the delivery when it arrives. The alert clears itself once stock is back.",
  },
  {
    id: "expired",
    label: "Expired",
    level: "critical",
    severityText: "Critical",
    message: "Cough syrup 100ml has expired.",
    fires: "A batch passes its expiry date.",
    next: "Take the batch off the shelf and record it as removed so your numbers stay true.",
  },
  {
    id: "low",
    label: "Low stock",
    level: "high",
    severityText: "High",
    message: "Ibuprofen 400mg is below its minimum (18 of 25).",
    fires: "Stock falls to the minimum level you set for that medicine.",
    next: "Order more now, before the shelf is empty.",
  },
  {
    id: "expiring",
    label: "Expiring soon",
    level: "medium",
    severityText: "Low, rising to High",
    message: "Metformin 500mg expires in 6 days.",
    fires: "A batch is within 30 days of expiry. Urgency rises at 14 days and again at 7.",
    next: "Move it to the front, run a promotion, or return it to the supplier.",
  },
  {
    id: "reorder",
    label: "Reorder point",
    level: "medium",
    severityText: "Medium",
    message: "Cetirizine 10mg reached its reorder point (40 of 40).",
    fires: "Stock reaches the reorder level you set.",
    next: "Place your usual order while there is still stock to sell.",
  },
  {
    id: "over",
    label: "Overstock",
    level: "low",
    severityText: "Low",
    message: "Paracetamol 500mg is above its maximum (520 of 500).",
    fires: "Stock reaches the maximum level you set.",
    next: "Hold off on new orders so cash is not tied up in stock that will sit.",
  },
];

const dot: Record<Level, string> = {
  critical: "bg-destructive",
  high: "bg-warning",
  medium: "bg-warning/60",
  low: "bg-primary",
};

const badge: Record<Level, string> = {
  critical: "bg-destructive/10 text-destructive",
  high: "bg-warning/20 text-[hsl(38_90%_24%)]",
  medium: "bg-warning/15 text-[hsl(38_90%_26%)]",
  low: "bg-primary/10 text-primary",
};

export default function AlertsDemo() {
  const [active, setActive] = useState(alertTypes[0].id);
  const a = alertTypes.find((x) => x.id === active) ?? alertTypes[0];

  return (
    <section className="bg-secondary/50 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        <div className="max-w-2xl">
          <h2 className="font-landing text-3xl font-extrabold tracking-tight sm:text-4xl">
            Problems show up before they cost you
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            MedStock checks every medicine each hour and raises an alert when something needs
            attention. Pick an alert to see when it fires and what to do.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div role="tablist" aria-label="Alert types" className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {alertTypes.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`alert-tab-${t.id}`}
                aria-selected={active === t.id}
                aria-controls="alert-panel"
                onClick={() => setActive(t.id)}
                className={cn(
                  "flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  active === t.id ? "border-primary/40 bg-card shadow-card" : "border-transparent hover:bg-card/60",
                )}
              >
                <span className={cn("size-2.5 shrink-0 rounded-full", dot[t.level])} aria-hidden />
                {t.label}
              </button>
            ))}
          </div>

          <div
            id="alert-panel"
            role="tabpanel"
            aria-labelledby={`alert-tab-${active}`}
            className="rounded-2xl border bg-card p-6 shadow-card sm:p-8"
          >
            <div className="flex items-center justify-between gap-3">
              <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", badge[a.level])}>
                {a.severityText}
              </span>
              <span className="text-xs text-muted-foreground">Sample alert</span>
            </div>
            <p className="mt-5 font-landing text-2xl font-bold leading-snug">{a.message}</p>

            <dl className="mt-6 space-y-4 text-sm">
              <div>
                <dt className="font-semibold">When it fires</dt>
                <dd className="mt-1 text-muted-foreground">{a.fires}</dd>
              </div>
              <div>
                <dt className="font-semibold">What to do</dt>
                <dd className="mt-1 text-muted-foreground">{a.next}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
