import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { ChartBarIcon as ChartBar } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"
import { coverageBarVariants, type CoverageBarVariantProps } from "./coverage-bar.variants"

export interface CoverageBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Row title. */
  label?: string
  /** Coverage percent, 0 to 100 (clamped for display). */
  percent: number
  /** Covered lines, shown in the footer when provided with `totalLines`. */
  coveredLines?: number
  /** Total lines, shown in the footer when provided with `coveredLines`. */
  totalLines?: number
  /** Percent at or above which coverage reads as healthy. Defaults to 80. */
  threshold?: number
}

function CoverageBar({
  label = "Test coverage",
  percent: rawPercent,
  coveredLines,
  totalLines,
  threshold = 80,
  variant,
  size,
  className,
  ...props
}: CoverageBarProps & CoverageBarVariantProps) {
  const percent = Math.min(100, Math.max(0, Math.round(rawPercent)))
  const safeThreshold = Math.min(100, Math.max(0, threshold))
  const tone = percent >= safeThreshold ? "emerald" : percent >= safeThreshold - 20 ? "amber" : "rose"
  const fill = tone === "emerald" ? "bg-rx-emerald" : tone === "amber" ? "bg-rx-amber" : "bg-rx-rose"
  const textTone = tone === "emerald" ? "text-rx-emerald" : tone === "amber" ? "text-rx-amber" : "text-rx-rose"
  const fmt = (value: number) => Math.max(0, Math.round(value)).toLocaleString("en-US")

  return (
    <div data-slot="coverage-bar" data-tone={tone} data-percent={percent} className={cn(coverageBarVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <ChartBar size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        <p className={cn("shrink-0 font-dotmatrix text-sm whitespace-nowrap tabular-nums transition-colors duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none", textTone)}><span key={percent} className="s02-overlay-in inline-block">{percent}%</span></p>
      </div>
      <ProgressPrimitive.Root
        role="meter"
        value={percent}
        min={0}
        max={100}
        aria-label={label}
        aria-valuetext={`${label} is ${percent} percent covered (threshold ${safeThreshold} percent)`}
        className="w-full"
      >
        <ProgressTrack className="h-2">
          <ProgressIndicator className={cn(fill, "motion-reduce:transition-none [&>span]:hidden")} />
          <span
            aria-hidden
            className="absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-foreground/70 transition-[left] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{ left: `${safeThreshold}%` }}
          />
        </ProgressTrack>
      </ProgressPrimitive.Root>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <p className="font-dotmatrix text-xs tabular-nums text-muted-foreground">THRESHOLD {safeThreshold}%</p>
        {coveredLines !== undefined && totalLines !== undefined ? (
          <p className="font-dotmatrix text-xs whitespace-nowrap tabular-nums text-muted-foreground">
            {fmt(coveredLines)} / {fmt(totalLines)} LINES
          </p>
        ) : (
          <p className={cn("text-xs font-normal whitespace-nowrap transition-colors duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none", textTone)}>
            {percent >= safeThreshold ? "Meets threshold" : "Below threshold"}
          </p>
        )}
      </div>
    </div>
  )
}

export { CoverageBar }
