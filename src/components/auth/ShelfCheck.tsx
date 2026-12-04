import { useState } from "react";
import { CellBar, type Tone } from "@/components/landing/CellBar";

const STOCK = 180;
const HORIZON = 30;

/** Login page companion: drag the slider and watch the stock bar change. Sample data only. */
export default function ShelfCheck() {
  const [perDay, setPerDay] = useState(9);
  const days = Math.ceil(STOCK / perDay);
  const tone: Tone = days <= 3 ? "critical" : days <= 7 ? "low" : "ok";
  const message =
    days <= 3 ? "Reorder now" : days <= 7 ? "Reorder this week" : days <= HORIZON ? "Plan your next order" : "You're covered";

  return (
    <div>
      <h1 className="font-landing text-4xl font-extrabold leading-tight tracking-tight">
        Welcome back. Your shelves are waiting.
      </h1>
      <p className="mt-4 text-lg text-white/70">
        Sign in to see today's alerts, pending approvals and what to reorder.
      </p>

      <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-semibold">Amoxicillin 250mg</p>
            <p className="text-sm text-white/55">{STOCK} capsules on hand</p>
          </div>
          <span
            className={
              tone === "critical"
                ? "rounded-full bg-destructive/20 px-2.5 py-0.5 text-xs font-medium text-red-200"
                : tone === "low"
                  ? "rounded-full bg-warning/20 px-2.5 py-0.5 text-xs font-medium text-amber-200"
                  : "rounded-full bg-success/20 px-2.5 py-0.5 text-xs font-medium text-emerald-200"
            }
          >
            {message}
          </span>
        </div>

        <CellBar
          value={Math.min(days, HORIZON)}
          max={HORIZON}
          cells={30}
          tone={tone}
          emptyClass="bg-white/15"
          className="mt-4"
        />
        <p className="mt-2 text-sm text-white/70" aria-live="polite">
          Lasts {days > HORIZON ? `more than ${HORIZON}` : days} day{days === 1 ? "" : "s"} at this pace
        </p>

        <div className="mt-5">
          <div className="flex items-baseline justify-between">
            <label htmlFor="shelf-rate" className="text-sm font-medium">
              Sold per day
            </label>
            <output htmlFor="shelf-rate" className="text-sm tabular-nums text-white/70">
              {perDay}
            </output>
          </div>
          <input
            id="shelf-rate"
            type="range"
            min={1}
            max={40}
            value={perDay}
            onChange={(e) => setPerDay(Number(e.target.value))}
            className="mt-2 w-full accent-warning"
          />
        </div>
        <p className="mt-3 text-xs text-white/45">Sample data</p>
      </div>
    </div>
  );
}
