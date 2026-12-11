import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { GaugeIcon as Gauge } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"
import type { SloCardProps } from "./slo-card.types"
import { sloCardVariants, type SloCardVariantProps } from "./slo-card.variants"

type SloCardState = "on-track" | "at-risk" | "missed"

const STATE_LABEL: Record<SloCardState, string> = {
  "on-track": "On track",
  "at-risk": "At risk",
  missed: "Missed",
}

const FILL_CLASS: Record<SloCardState, string> = {
  "on-track": "bg-brand",
  "at-risk": "bg-rx-amber",
  missed: "bg-rx-rose",
}

const STATE_TEXT: Record<SloCardState, string> = {
  "on-track": "text-muted-foreground",
  "at-risk": "text-rx-amber",
  missed: "text-rx-rose",
}

function SloCard({
  name = "Checkout success rate",
  sliLabel,
  target = 99.95,
  actual,
  windowLabel,
  errorBudgetRemaining,
  variant,
  size,
  className,
  ...props
}: SloCardProps & SloCardVariantProps) {
  const clamped = Math.min(100, Math.max(0, actual))
  const safeTarget = Math.min(100, Math.max(0, target))
  const state: SloCardState =
    clamped >= safeTarget ? "on-track" : clamped >= safeTarget - 0.1 ? "at-risk" : "missed"
  const budget =
    errorBudgetRemaining !== undefined
      ? Math.min(100, Math.max(0, errorBudgetRemaining))
      : undefined

  return (
    <div
      data-slot="slo-card"
      data-tone={state}
      className={cn(sloCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Gauge size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{name}</span>
        </p>
        <Badge variant="outline" className="shrink-0 font-dotmatrix">
          SLO · INTERNAL
        </Badge>
      </div>

      {sliLabel ? (
        <p className="-mt-1.5 font-dotmatrix text-xs text-muted-foreground">{sliLabel}</p>
      ) : null}

      <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
        <p
          key={clamped}
          className="font-dotmatrix text-2xl tabular-nums text-foreground animate-[s02-fade-in_180ms_var(--ease-snappy)] motion-reduce:animate-none"
        >
          {clamped.toFixed(2)}
          <span className="text-base text-muted-foreground">%</span>
        </p>
        <p
          className={cn(
            "text-xs font-normal whitespace-nowrap transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            STATE_TEXT[state],
          )}
        >
          {STATE_LABEL[state]}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="flex flex-col rounded-lg border border-border/35 bg-muted/30 px-3 py-2">
          <span className="font-dotmatrix text-xs text-muted-foreground">OBJECTIVE</span>
          <span className="font-dotmatrix text-sm whitespace-nowrap text-foreground tabular-nums">
            {safeTarget.toFixed(2)}%
          </span>
        </div>
        <div className="flex flex-col rounded-lg border border-border/35 bg-muted/30 px-3 py-2">
          <span className="font-dotmatrix text-xs text-muted-foreground">MEASURED SLI</span>
          <span className="font-dotmatrix text-sm whitespace-nowrap text-foreground tabular-nums">
            {clamped.toFixed(2)}%
          </span>
        </div>
      </div>

      <ProgressPrimitive.Root
        role="meter"
        value={clamped}
        min={0}
        max={100}
        aria-label={`${name} SLO attainment`}
        aria-valuetext={`${clamped.toFixed(2)}% measured SLI against an internal objective of ${safeTarget.toFixed(2)}%, ${STATE_LABEL[state].toLowerCase()}`}
        className="w-full"
      >
        <ProgressTrack className="h-2">
          <ProgressIndicator
            className={cn(
              FILL_CLASS[state],
              "transition-[width,background-color] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none [&>span]:hidden",
            )}
          />
          <span
            aria-hidden
            className="absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-foreground/80"
            style={{ left: `${safeTarget}%` }}
          />
        </ProgressTrack>
      </ProgressPrimitive.Root>

      <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {windowLabel ?? "ROLLING 30D"}
        </p>
        {budget !== undefined ? (
          <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
            ERROR BUDGET {budget.toFixed(0)}% LEFT
          </p>
        ) : null}
      </div>
    </div>
  )
}

export { SloCard }
