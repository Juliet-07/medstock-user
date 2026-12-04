import { useState } from "react";
import { CellBar, type Tone } from "@/components/landing/CellBar";
import { cn } from "@/lib/utils";

const TRIAL_DAYS = 14;

const milestones: { day: number; title: string; text: string }[] = [
  { day: 1, title: "Your trial starts", text: "Your manager signs in and adds up to 5 staff accounts and 2 branches." },
  { day: 7, title: "7 days left", text: "We email you and show a notice in the app." },
  { day: 11, title: "3 days left", text: "A second reminder, by email and in the app." },
  { day: 13, title: "1 day left", text: "The last reminder before access pauses." },
  {
    day: 14,
    title: "Choose a plan",
    text: "We email an invoice. Your plan changes once we confirm your payment. Otherwise accounts are disabled until you do. Your data is kept.",
  },
];

/** Sign-up page companion: what happens during the 14-day trial. Hover or focus a step. */
export default function TrialTimeline() {
  const [active, setActive] = useState(0);
  const day = milestones[active].day;
  const tone: Tone = day >= 14 ? "critical" : day >= 7 ? "low" : "ok";

  return (
    <div>
      <h1 className="font-landing text-4xl font-extrabold leading-tight tracking-tight">
        14 days free. No payment details.
      </h1>
      <p className="mt-4 text-lg text-white/70">
        Send your pharmacy's details. Once our team approves them, your trial starts and every feature is
        open to you and your team.
      </p>

      <div className="mt-8">
        <CellBar value={day} max={TRIAL_DAYS} cells={TRIAL_DAYS} tone={tone} emptyClass="bg-white/15" className="[&>span]:h-5 [&>span]:w-2.5" />
        <p className="mt-2 text-sm text-white/55">Day {day} of {TRIAL_DAYS}</p>
      </div>

      <ol className="mt-6 space-y-1.5">
        {milestones.map((m, i) => (
          <li key={m.day}>
            <button
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-current={active === i}
              className={cn(
                "w-full rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warning",
                active === i ? "border-white/20 bg-white/[0.07]" : "border-transparent hover:bg-white/[0.04]",
              )}
            >
              <span className="flex items-baseline justify-between gap-3">
                <span className="font-semibold">{m.title}</span>
                <span className="text-xs tabular-nums text-white/50">Day {m.day}</span>
              </span>
              {active === i && <span className="mt-1 block text-sm leading-relaxed text-white/70">{m.text}</span>}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
