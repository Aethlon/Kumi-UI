import { Badge } from "../badge/badge"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import { planProgressVariants, type PlanProgressVariantProps } from "./plan-progress.variants"
import type { PlanProgressProps, PlanProgressTone } from "./plan-progress.types"

/* Hue rides the indicator dot, never the body text; the word stays printed. */
const TONE_DOT: Record<PlanProgressTone, string> = {
  neutral: "bg-muted-foreground/60",
  running: "bg-rx-sky s02-breathe",
  done: "bg-rx-emerald",
  blocked: "bg-rx-amber",
}

const TONE_LABEL: Record<PlanProgressTone, string> = {
  neutral: "Pending",
  running: "Running",
  done: "Done",
  blocked: "Blocked",
}

/**
 * Headline progress readout for a plan: title, `done/total · percent` in
 * dotmatrix type, the Progress bar, and the current step. Purely presentational
 * — the caller owns the counts (see the example, where a button advances them).
 */
function PlanProgress({
  title = "Progress",
  done,
  total,
  currentStep,
  statusLabel,
  tone,
  variant,
  className,
}: PlanProgressProps & PlanProgressVariantProps) {
  const safeTotal = Math.max(0, Math.floor(total))
  const safeDone = Math.min(safeTotal, Math.max(0, Math.floor(done)))
  const percent = safeTotal > 0 ? Math.round((safeDone / safeTotal) * 100) : 0
  const resolvedTone: PlanProgressTone =
    tone ?? (safeTotal > 0 && safeDone === safeTotal ? "done" : safeDone > 0 ? "running" : "neutral")

  return (
    <section
      data-slot="plan-progress"
      data-tone={resolvedTone}
      aria-label={title}
      className={cn(planProgressVariants({ variant }), "s02-list-in", className)}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 truncate text-sm font-normal text-foreground">{title}</p>
        <Badge
          variant="outline"
          className="shrink-0 gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
        >
          <span aria-hidden className={cn("size-1.5 rounded-full", TONE_DOT[resolvedTone])} />
          {statusLabel ?? TONE_LABEL[resolvedTone]}
        </Badge>
      </div>

      <Progress
        value={percent}
        aria-label={`${title}: ${safeDone} of ${safeTotal} steps done`}
        className="[&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)] motion-reduce:[&_[data-slot=progress-indicator]]:transition-none"
      />

      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <p
          className="font-dotmatrix text-xs text-muted-foreground tabular-nums"
          aria-live="polite"
        >
          <span
            key={percent}
            className="s02-pop-in inline-block [animation-duration:var(--duration-micro)] motion-reduce:animate-none"
          >
            {safeDone}/{safeTotal} · {percent}%
          </span>
        </p>
        {currentStep ? (
          <p className="min-w-0 truncate text-xs font-normal text-muted-foreground">
            {currentStep}
          </p>
        ) : null}
      </div>
    </section>
  )
}

export { PlanProgress }
