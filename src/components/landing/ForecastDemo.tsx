import { useState } from "react";
import { cn } from "@/lib/utils";

const HORIZON = 30;

function advice(days: number) {
  if (days <= 3)
    return {
      title: "Reorder now",
      text: `At this pace you run out in ${days} day${days === 1 ? "" : "s"}.`,
    };
  if (days <= 7)
    return {
      title: "Reorder this week",
      text: `At this pace you run out in ${days} days.`,
    };
  if (days <= HORIZON)
    return {
      title: "Plan your next order",
      text: `Stock lasts about ${days} days at this pace.`,
    };
  return {
    title: "You're covered",
    text: `Stock lasts more than ${HORIZON} days at this pace.`,
  };
}

export default function ForecastDemo() {
  const [stock, setStock] = useState(300);
  const [demand, setDemand] = useState(14);

  const days = Math.ceil(stock / demand);
  const result = advice(days);

  const cells = Array.from({ length: HORIZON }, (_, i) => {
    const remaining = stock - demand * (i + 1);
    if (remaining <= 0) return "out" as const;
    if (remaining < demand * 3) return "low" as const;
    return "ok" as const;
  });

  return (
    <section className="bg-ink py-20 text-white lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-12">
        <div>
          <h2 className="font-landing text-3xl font-extrabold tracking-tight sm:text-4xl">
            When will this medicine run out?
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-white/70">
            MedStock turns your daily sales into a simple answer: how many days
            of stock are left, and when to order. Move the sliders to try it.
          </p>

          <div className="mt-8 space-y-7">
            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="stock" className="text-sm font-medium">
                  Stock on hand
                </label>
                <output
                  htmlFor="stock"
                  className="text-sm tabular-nums text-white/70"
                >
                  {stock} units
                </output>
              </div>
              <input
                id="stock"
                type="range"
                min={50}
                max={1000}
                step={10}
                value={stock}
                onChange={(e) => setStock(Number(e.target.value))}
                className="mt-3 w-full accent-warning"
              />
            </div>
            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="demand" className="text-sm font-medium">
                  Sold per day
                </label>
                <output
                  htmlFor="demand"
                  className="text-sm tabular-nums text-white/70"
                >
                  {demand} units
                </output>
              </div>
              <input
                id="demand"
                type="range"
                min={1}
                max={60}
                step={1}
                value={demand}
                onChange={(e) => setDemand(Number(e.target.value))}
                className="mt-3 w-full accent-warning"
              />
            </div>
          </div>

          <p className="mt-8 flex flex-wrap items-center gap-2 text-sm text-white/60">
            <span className="rounded-full border border-white/25 px-2 py-0.5 text-[11px] font-medium text-white/80">
              Soon
            </span>
            AI-enhanced predictions are in development. Today, forecasts use
            your recent average demand.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8 lg:self-center">
          <p className="text-sm text-white/60">
            The next {HORIZON} days, one capsule per day
          </p>

          <div
            className="mt-4 grid grid-cols-10 gap-1.5 sm:grid-cols-[repeat(15,minmax(0,1fr))]"
            role="img"
            aria-label={`Stock lasts ${days > HORIZON ? `more than ${HORIZON}` : days} days`}
          >
            {cells.map((c, i) => (
              <span
                key={i}
                className={cn(
                  "h-9 rounded-full transition-colors duration-300",
                  c === "ok" && "bg-success",
                  c === "low" && "bg-warning",
                  c === "out" &&
                    "border border-destructive/70 bg-destructive/10",
                )}
              />
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-white/60">
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-success" aria-hidden />{" "}
              Enough stock
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-warning" aria-hidden />{" "}
              Under 3 days left
            </span>
            <span className="flex items-center gap-1.5">
              <span
                className="size-2.5 rounded-full border border-destructive/70"
                aria-hidden
              />{" "}
              Out of stock
            </span>
          </div>

          <div
            className="mt-8 border-t border-white/10 pt-6"
            aria-live="polite"
          >
            <p className="font-landing text-3xl font-extrabold text-warning">
              {result.title}
            </p>
            <p className="mt-2 text-white/75">{result.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
