import { cn } from "@/lib/utils";

export type Tone = "ok" | "low" | "critical" | "info";

const toneFill: Record<Tone, string> = {
  ok: "bg-success",
  low: "bg-warning",
  critical: "bg-destructive",
  info: "bg-primary",
};

interface CellBarProps {
  value: number;
  max: number;
  cells?: number;
  tone?: Tone;
  /** Class for the unfilled cells, so the bar works on light and dark surfaces. */
  emptyClass?: string;
  /** When set, cells fill in one after another, starting after this many ms. */
  animateDelay?: number;
  className?: string;
}

/**
 * Stock level drawn as a row of capsules, like a blister pack.
 * The same motif is reused across the landing page for stock and for forecast days.
 */
export function CellBar({
  value,
  max,
  cells = 16,
  tone = "ok",
  emptyClass = "bg-foreground/10",
  animateDelay,
  className,
}: CellBarProps) {
  const filled = Math.max(0, Math.min(cells, Math.round((value / max) * cells)));
  const animated = animateDelay !== undefined;

  return (
    <div
      className={cn("flex items-center gap-[3px]", className)}
      role="img"
      aria-label={`${value} of ${max}`}
    >
      {Array.from({ length: cells }).map((_, i) => {
        const isFilled = i < filled;
        return (
          <span
            key={i}
            className={cn(
              "h-3.5 w-1.5 origin-bottom rounded-full",
              isFilled ? toneFill[tone] : emptyClass,
              animated && isFilled && "motion-safe:animate-cell-in",
            )}
            style={animated && isFilled ? { animationDelay: `${animateDelay + i * 30}ms` } : undefined}
          />
        );
      })}
    </div>
  );
}
