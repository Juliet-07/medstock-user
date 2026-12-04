import { useState } from "react";
import {
  BellRing,
  Check,
  History,
  LineChart,
  TrendingUp,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CellBar, type Tone } from "./CellBar";

const inventoryRows: {
  name: string;
  batch: string;
  expiry: string;
  qty: number;
  max: number;
  tone: Tone;
}[] = [
  {
    name: "Paracetamol 500mg",
    batch: "B-2411-A",
    expiry: "Nov 2028",
    qty: 420,
    max: 500,
    tone: "ok",
  },
  {
    name: "Amoxicillin 250mg",
    batch: "B-2407-C",
    expiry: "Jun 2027",
    qty: 18,
    max: 120,
    tone: "low",
  },
  {
    name: "Cetirizine 10mg",
    batch: "B-2409-B",
    expiry: "Mar 2029",
    qty: 260,
    max: 300,
    tone: "ok",
  },
  {
    name: "Metformin 500mg",
    batch: "B-2403-D",
    expiry: "Sep 2027",
    qty: 140,
    max: 400,
    tone: "ok",
  },
];

const compact = [
  {
    icon: BellRing,
    title: "Alerts that find problems first",
    text: "Low stock, reorder points, overstock, expiring and expired medicines are flagged automatically, most urgent first.",
  },
  {
    icon: TrendingUp,
    title: "Fast and slow movers",
    text: "See what sells and what sits, based on the last 30 days of stock going out.",
  },
  {
    icon: LineChart,
    title: "Forecasts you can act on",
    text: "Project how long current stock will last and get a plain reorder recommendation.",
  },
  {
    icon: History,
    title: "A trail for every change",
    text: "Each stock movement records who made it, why, and the balance left afterwards.",
  },
];

function ApprovalDemo() {
  const [state, setState] = useState<"pending" | "approved" | "rejected">(
    "pending",
  );

  return (
    <div className="rounded-xl bg-secondary p-5 sm:p-6">
      <p className="text-sm text-muted-foreground">
        Submitted by Eric N. · 2 minutes ago
      </p>
      <div className="mt-3 rounded-lg border bg-card p-4 shadow-card">
        <p className="font-semibold">Cetirizine 10mg</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Tablets · Batch B-2412-D · 300 units · Expires Mar 2029
        </p>

        {state === "pending" ? (
          <div className="mt-4 flex gap-2">
            <Button
              variant="success"
              size="sm"
              onClick={() => setState("approved")}
            >
              <Check /> Approve
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setState("rejected")}
            >
              <X /> Reject
            </Button>
          </div>
        ) : (
          <div
            className={cn(
              "mt-4 flex items-center justify-between gap-3 rounded-md px-3 py-2 text-sm",
              state === "approved"
                ? "bg-success/15 text-[hsl(152_60%_22%)]"
                : "bg-destructive/10 text-destructive",
            )}
            role="status"
          >
            <span>
              {state === "approved"
                ? "Approved. It now appears in your inventory."
                : "Rejected. Eric can see your reason and submit a correction."}
            </span>
            <button
              type="button"
              onClick={() => setState("pending")}
              className="shrink-0 font-medium underline underline-offset-2"
            >
              Undo
            </button>
          </div>
        )}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Try the buttons. This is a live preview, not real data.
      </p>
    </div>
  );
}

export default function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-16 bg-background py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        <div className="max-w-2xl">
          <h2 className="font-landing text-3xl font-extrabold tracking-tight sm:text-4xl">
            From the shelf to the reorder list
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Record stock, check it, and act on it, without spreadsheets or
            end-of-month surprises.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          {/* Inventory */}
          <div className="rounded-2xl border bg-card p-6 shadow-card sm:p-8">
            <h3 className="font-landing text-xl font-bold">
              Every batch, in one place
            </h3>
            <p className="mt-2 max-w-md text-muted-foreground">
              Record each medicine with its batch number, expiry date, unit
              price and category. Stock updates the moment someone records an
              item in or out.
            </p>
            <ul className="mt-6 divide-y rounded-lg border">
              {inventoryRows.map((r) => (
                <li
                  key={r.name}
                  className="flex items-center justify-between gap-4 px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{r.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {r.batch} · Expires {r.expiry}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-4">
                    <CellBar
                      value={r.qty}
                      max={r.max}
                      cells={12}
                      tone={r.tone}
                      className="hidden sm:flex"
                    />
                    <span className="w-10 text-right text-sm font-semibold tabular-nums">
                      {r.qty}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Approval */}
          <div className="flex flex-col rounded-2xl bg-ink p-6 text-white sm:p-8">
            <h3 className="font-landing text-xl font-bold">
              Nothing goes live unchecked
            </h3>
            <p className="mt-2 text-white/70">
              Staff submit new medicines. A manager approves or rejects each
              one, with a reason, so your records stay clean.
            </p>
            <div className="mt-6 text-foreground">
              <ApprovalDemo />
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-10 border-t pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {compact.map((c) => (
            <div key={c.title}>
              <c.icon className="size-6 text-primary" aria-hidden />
              <h3 className="mt-4 font-landing text-base font-bold">
                {c.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {c.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
