import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { Gauge } from "@phosphor-icons/react"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"
import { cn } from "@kumi/utils"

import { livenessMeterVariants, type LivenessMeterVariantProps } from "./liveness-meter.variants"
import type { LivenessMeterProps } from "./liveness-meter.types"

type LivenessTone = "emerald" | "amber" | "rose"

const FILL_CLASS: Record<LivenessTone, string> = {
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
}

const TONE_WORD: Record<LivenessTone, string> = {
  emerald: "Live",
  amber: "Degraded",
  rose: "Down",
}

const TONE_TEXT_CLASS: Record<LivenessTone, string> = {
  emerald: "text-rx-emerald",
  amber: "text-rx-amber",
  rose: "text-rx-rose",
}

function toneFor(value: number, threshold: number): LivenessTone {
  if (value >= threshold) return "emerald"
  if (value >= threshold / 2) return "amber"
  return "rose"
}

function LivenessMeter({
  className,
  variant = "default",
  size = "md",
  label = "Liveness",
  value,
  threshold = 95,
  description,
  children,
  ...props
}: LivenessMeterProps & LivenessMeterVariantProps) {
  const clamped = Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0))
  const clampedThreshold = Math.min(100, Math.max(0, threshold))
  const tone = toneFor(clamped, clampedThreshold)

  return (
    <div
      data-slot="liveness-meter"
      data-tone={tone}
      data-threshold={clampedThreshold}
      className={cn(livenessMeterVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm text-foreground">
          <Gauge size={16} weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        <span className={cn("shrink-0 text-xs", TONE_TEXT_CLASS[tone])}>{TONE_WORD[tone]}</span>
      </div>

      <div className="flex min-w-0 items-baseline gap-1.5">
        <p className="font-dotmatrix text-3xl text-foreground tabular-nums">{Math.round(clamped)}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">%</p>
        <p className="ml-auto font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {`THRESHOLD ${Math.round(clampedThreshold)}%`}
        </p>
      </div>

      <ProgressPrimitive.Root
        role="meter"
        value={clamped}
        min={0}
        max={100}
        aria-label={label}
        aria-valuetext={`${label} ${Math.round(clamped)} percent, ${TONE_WORD[tone].toLowerCase()}, threshold ${Math.round(clampedThreshold)} percent`}
        className="w-full"
      >
        <ProgressTrack className="h-2">
          <ProgressIndicator
            className={cn(FILL_CLASS[tone], "motion-reduce:transition-none [&>span]:hidden")}
          />
          <span
            aria-hidden
            data-threshold-tick=""
            className="absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-foreground/70"
            style={{ left: `${clampedThreshold}%` }}
          />
        </ProgressTrack>
      </ProgressPrimitive.Root>

      {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}

      {children}
    </div>
  )
}

export { LivenessMeter }
