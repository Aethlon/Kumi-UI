import {
  ArrowDownIcon as ArrowDown,
  ArrowRightIcon as ArrowRight,
  ArrowUpIcon as ArrowUp,
  GaugeIcon as Gauge,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Progress } from "../progress/progress"
import { benchmarkCardVariants, type BenchmarkCardVariantProps } from "./benchmark-card.variants"
import type { BenchmarkCardProps } from "./benchmark-card.types"

function defaultFormat(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1)
}

function BenchmarkCard({
  className,
  variant = "default",
  size = "md",
  label = "Benchmark",
  value,
  baseline,
  unit,
  lowerIsBetter = true,
  formatValue,
  description,
  ...props
}: BenchmarkCardProps & BenchmarkCardVariantProps) {
  const format = formatValue ?? defaultFormat
  const deltaPercent = baseline !== 0 ? ((value - baseline) / baseline) * 100 : 0
  const improved = lowerIsBetter ? value < baseline : value > baseline
  const worsened = lowerIsBetter ? value > baseline : value < baseline
  const tone = improved ? "text-rx-emerald" : worsened ? "text-rx-rose" : "text-muted-foreground"
  const DeltaIcon = improved && lowerIsBetter ? ArrowDown : worsened && lowerIsBetter ? ArrowUp : improved || worsened ? (improved ? ArrowUp : ArrowDown) : ArrowRight
  const barPercent =
    baseline > 0 ? Math.min(100, Math.max(0, Math.round((value / baseline) * 100))) : 0
  const barFill = worsened
    ? "[&_[data-slot=progress-indicator]]:bg-rx-rose"
    : "[&_[data-slot=progress-indicator]]:bg-rx-emerald"

  return (
    <div
      data-slot="benchmark-card"
      data-trend={improved ? "improved" : worsened ? "regressed" : "flat"}
      className={cn(benchmarkCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start justify-between gap-2">
        <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <Gauge size={16} weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        <Badge
          key={improved ? "improved" : worsened ? "regressed" : "flat"}
          variant="outline"
          className={cn("s02-overlay-in shrink-0 font-dotmatrix text-xs transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", tone)}
        >
          <DeltaIcon size={12} weight="light" aria-hidden="true" />
          {`${Math.abs(deltaPercent).toFixed(1)}%`}
        </Badge>
      </div>

      <p key={value} className="s02-overlay-in font-dotmatrix text-3xl text-foreground tabular-nums">
        {format(value)}
        {unit ? <span className="ml-1 text-sm text-muted-foreground">{unit}</span> : null}
      </p>

      <Progress
        value={barPercent}
        aria-label={`${label} is ${Math.abs(deltaPercent).toFixed(1)} percent ${improved ? "better" : worsened ? "worse" : "equal"} than baseline`}
        className={cn(
          "motion-reduce:[&_[data-slot=progress-indicator]]:transition-none [&_[data-slot=progress-indicator]]:transition-[width] [&_[data-slot=progress-indicator]]:duration-500 [&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)]",
          barFill,
        )}
      />

      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          BASELINE <span className="text-foreground">{format(baseline)}</span>
          {unit ? <span> {unit}</span> : null}
        </p>
        <p className={cn("font-dotmatrix text-xs tabular-nums", tone)}>
          {improved ? "FASTER" : worsened ? "SLOWER" : "ON BASELINE"}
        </p>
      </div>

      {description ? <p className="text-xs text-muted-foreground">{description}</p> : null}
    </div>
  )
}

export { BenchmarkCard }
