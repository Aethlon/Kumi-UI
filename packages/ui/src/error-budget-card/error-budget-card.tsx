import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { TimerIcon as Timer } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"
import { errorBudgetCardVariants, type ErrorBudgetCardVariantProps } from "./error-budget-card.variants"

export interface ErrorBudgetCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string
  /** Budget still remaining, percent (0–100). */
  remainingPercent: number
  /** Total budget expressed in minutes, for a "minutes left" caption. */
  totalMinutes?: number
  windowLabel?: string
  resetLabel?: string
}

type ErrorBudgetTone = "brand" | "amber" | "rose"

const FILL_CLASS: Record<ErrorBudgetTone, string> = {
  brand: "bg-brand",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
}

const TONE_LABEL: Record<ErrorBudgetTone, string> = {
  brand: "Within budget",
  amber: "Low budget",
  rose: "Budget critical",
}

function toneFor(remaining: number): ErrorBudgetTone {
  if (remaining > 25) return "brand"
  if (remaining > 10) return "amber"
  return "rose"
}

function ErrorBudgetCard({
  label = "Error budget",
  remainingPercent,
  totalMinutes,
  windowLabel,
  resetLabel,
  variant,
  size,
  className,
  ...props
}: ErrorBudgetCardProps & ErrorBudgetCardVariantProps) {
  const remaining = Math.min(100, Math.max(0, remainingPercent))
  const consumed = Math.round((100 - remaining) * 10) / 10
  const tone = toneFor(remaining)
  const minutesLeft =
    totalMinutes !== undefined ? Math.round(Math.max(0, totalMinutes) * (remaining / 100)) : undefined

  /* The headline number rolls to a new value over 300ms instead of
     snapping; the meter itself stays bound to the prop value. */
  const [displayRemaining, setDisplayRemaining] = React.useState(remaining)
  const displayRef = React.useRef(remaining)
  const firstRenderRef = React.useRef(true)
  React.useEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false
      return
    }
    const from = displayRef.current
    const to = remaining
    if (from === to) return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      displayRef.current = to
      setDisplayRemaining(to)
      return
    }
    let frame = 0
    const started = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / 300)
      const eased = 1 - (1 - progress) * (1 - progress)
      const value = from + (to - from) * eased
      displayRef.current = value
      setDisplayRemaining(value)
      if (progress < 1) frame = window.requestAnimationFrame(tick)
    }
    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [remaining])

  return (
    <div
      data-slot="error-budget-card"
      data-tone={tone}
      className={cn(errorBudgetCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Timer size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        {windowLabel ? (
          <p className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground">
            {windowLabel}
          </p>
        ) : null}
      </div>

      <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
        <p className="font-dotmatrix text-2xl tabular-nums text-foreground">
          {displayRemaining.toFixed(0)}
          <span className="text-base text-muted-foreground">%</span>
        </p>
        <p className="text-xs font-normal whitespace-nowrap text-muted-foreground">remaining</p>
        <p className="flex items-center gap-1.5 text-xs font-normal whitespace-nowrap text-foreground">
          <span aria-hidden className={cn("size-2 shrink-0 rounded-full", FILL_CLASS[tone])} />
          {TONE_LABEL[tone]}
        </p>
        <p className="ml-auto font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {consumed.toFixed(0)}% CONSUMED
        </p>
      </div>

      <ProgressPrimitive.Root
        role="meter"
        value={remaining}
        min={0}
        max={100}
        aria-label={`${label} remaining`}
        aria-valuetext={`${remaining.toFixed(0)}% of the error budget remains, ${consumed.toFixed(0)}% consumed`}
        className="w-full"
      >
        <ProgressTrack className="h-2">
          <ProgressIndicator
            className={cn(FILL_CLASS[tone], "motion-reduce:transition-none [&>span]:hidden")}
          />
        </ProgressTrack>
      </ProgressPrimitive.Root>

      <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        {minutesLeft !== undefined ? (
          <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
            {minutesLeft} MIN LEFT
          </p>
        ) : (
          <span />
        )}
        {resetLabel ? (
          <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
            {resetLabel}
          </p>
        ) : null}
      </div>
    </div>
  )
}

export { ErrorBudgetCard }
