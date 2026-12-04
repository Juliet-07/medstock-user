import { Link } from "react-router-dom";
import { BellRing } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CellBar, type Tone } from "./CellBar";

interface ShelfLabel {
  name: string;
  detail: string;
  qty: number;
  max: number;
  unit: string;
  tone: Tone;
  status: string;
}

// Sample data only. These stand in for what a pharmacy would see on its own dashboard.
const labels: ShelfLabel[] = [
  {
    name: "Paracetamol 500mg",
    detail: "Tablets · Batch B-2411-A · Expires Nov 2028",
    qty: 420,
    max: 500,
    unit: "tablets",
    tone: "ok",
    status: "In stock",
  },
  {
    name: "Amoxicillin 250mg",
    detail: "Capsules · Batch B-2407-C · Expires Jun 2027",
    qty: 18,
    max: 120,
    unit: "capsules",
    tone: "low",
    status: "Low stock",
  },
  {
    name: "Ibuprofen 400mg",
    detail: "Tablets · Batch B-2402-F · Expires in 9 days",
    qty: 90,
    max: 400,
    unit: "tablets",
    tone: "critical",
    status: "Expiring soon",
  },
];

const edge: Record<string, string> = {
  ok: "border-l-success",
  low: "border-l-warning",
  critical: "border-l-destructive",
};

const chip: Record<string, string> = {
  ok: "bg-success/15 text-[hsl(152_60%_24%)]",
  low: "bg-warning/20 text-[hsl(38_90%_24%)]",
  critical: "bg-destructive/10 text-destructive",
};

// Staggered like labels clipped along a shelf rail. Only applied on wide screens.
const shelfOffset = [
  "lg:-translate-x-4 lg:-rotate-1",
  "lg:translate-x-6 lg:rotate-[0.6deg]",
  "lg:-translate-x-1 lg:-rotate-[0.4deg]",
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-white">
      {/* Dot grid, like the cells of a blister pack */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_1px_1px,hsl(204_45%_45%/0.5)_1px,transparent_0)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
      />

      <div className="relative mx-auto grid max-w-6xl gap-16 px-6 pb-24 pt-32 lg:grid-cols-[1fr_1.02fr] lg:items-center lg:gap-12 lg:px-12 lg:pb-32 lg:pt-40">
        <div>
          <h1 className="font-landing text-[2.5rem] font-extrabold leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.6rem]">
            Know what's on your shelf before it runs out or expires.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
            MedStock AI tracks every batch, warns your team about low and
            expiring medicines, and shows what to reorder. Staff record stock,
            managers approve it, and every change leaves a trail.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              variant="warning"
              size="xl"
              asChild
              className="sm:min-w-[210px]"
            >
              <Link to="/signup">Start free trial</Link>
            </Button>
            <Button
              size="xl"
              variant="outline"
              asChild
              className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <a href="#how-it-works">See how it works</a>
            </Button>
          </div>

          <p className="mt-5 text-sm text-white/55">
            14 days free, no payment details. Our team reviews every pharmacy
            before its trial starts.
          </p>
        </div>

        {/* Shelf labels */}
        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <div className="space-y-4">
            {labels.map((l, i) => (
              <div
                key={l.name}
                className={cn("transition-transform", shelfOffset[i])}
              >
                <div
                  className="motion-safe:animate-label-in"
                  style={{ animationDelay: `${250 + i * 170}ms` }}
                >
                  <div
                    className={cn(
                      "rounded-md border-l-4 bg-white p-4 text-foreground shadow-[0_22px_44px_-14px_rgba(0,0,0,0.55)]",
                      edge[l.tone],
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-semibold leading-tight">{l.name}</p>
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium",
                          chip[l.tone],
                        )}
                      >
                        {l.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {l.detail}
                    </p>
                    <div className="mt-4 flex items-end justify-between gap-4">
                      <CellBar
                        value={l.qty}
                        max={l.max}
                        cells={18}
                        tone={l.tone}
                        animateDelay={650 + i * 170}
                      />
                      <p className="text-sm tabular-nums">
                        <span className="text-xl font-bold">{l.qty}</span>{" "}
                        <span className="text-muted-foreground">{l.unit}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* The alert that follows from the label above it */}
          <div
            className="relative z-10 -mt-1 ml-auto w-[94%] motion-safe:animate-toast-in sm:w-[22rem] lg:mr-[-0.5rem]"
            style={{ animationDelay: "1750ms" }}
          >
            <div className="flex items-start gap-3 rounded-xl border border-warning/40 bg-[hsl(204_50%_17%)] p-4 shadow-[0_22px_44px_-14px_rgba(0,0,0,0.6)]">
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-warning text-warning-foreground">
                <BellRing className="size-4" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-semibold">Low stock alert</p>
                <p className="mt-0.5 text-sm leading-snug text-white/70">
                  Amoxicillin 250mg is below its minimum of 25 capsules. 18
                  left.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-white/45 lg:text-left">
            Sample data
          </p>
        </div>
      </div>
    </section>
  );
}
