import { TrendUpIcon as TrendUp } from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import { forecastCardVariants, type ForecastCardVariantProps } from "./forecast-card.variants"
import type { ForecastCardProps } from "./forecast-card.types"

function defaultFormat(value: number) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: Math.abs(value) < 10 ? 1 : 0,
  }).format(value)
}

function pct(value: number, min: number, span: number) {
  if (span <= 0) return 50
  return Math.min(100, Math.max(0, ((value - min) / span) * 100))
}

function ForecastCard({
  title,
  predictedValue,
  low,
  high,
  unit,
  horizon,
  confidence,
  formatValue = defaultFormat,
  time,
  variant,
  density,
  className,
  children,
  ...props
}: ForecastCardProps & ForecastCardVariantProps) {
  const lo = Math.min(low, predictedValue)
  const hi = Math.max(high, predictedValue)
  const rawSpan = hi - lo
  const pad = rawSpan > 0 ? rawSpan * 0.25 : Math.max(1, Math.abs(hi) * 0.1)
  const domainMin = lo - pad
  const domainSpan = hi - lo + pad * 2

  const bandLeft = pct(lo, domainMin, domainSpan)
  const bandWidth = Math.max(2, pct(hi, domainMin, domainSpan) - bandLeft)
  const markerLeft = pct(predictedValue, domainMin, domainSpan)

  const clampedConfidence =
    confidence === undefined ? undefined : Math.min(100, Math.max(0, Math.round(confidence)))

  const rangeLabel = `Likely range ${formatValue(low)} to ${formatValue(high)}${unit ? ` ${unit}` : ""}, predicted ${formatValue(predictedValue)}${unit ? ` ${unit}` : ""}`

  return (
    <article
      data-slot="forecast-card"
      className={cn(forecastCardVariants({ variant, density }), className)}
      {...props}
    >
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
        <h3 className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <span aria-hidden className="inline-flex shrink-0 text-brand">
            <TrendUp size={16} weight="light" />
          </span>
          <span className="truncate">{title}</span>
        </h3>
        {horizon ? (
          <Badge
            variant="outline"
            className="shrink-0 border-border/35 font-dotmatrix text-[0.62rem] tracking-wide text-muted-foreground uppercase"
          >
            {horizon}
          </Badge>
        ) : null}
      </div>

      <div>
        <p className="font-dotmatrix text-[0.62rem] tracking-wide text-muted-foreground uppercase">
          Predicted
        </p>
        <p className="mt-1 font-dotmatrix text-xl leading-none font-normal text-foreground tabular-nums">
          {formatValue(predictedValue)}
          {unit ? <span className="ml-1 text-xs text-muted-foreground">{unit}</span> : null}
        </p>
      </div>

      <div className="grid gap-1.5">
        <div
          role="img"
          aria-label={rangeLabel}
          data-slot="forecast-range"
          className="relative h-2 rounded-full bg-muted"
        >
          <span
            aria-hidden
            className="absolute top-0 h-full rounded-full bg-brand/30 transition-[left,width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{ left: `${bandLeft}%`, width: `${bandWidth}%` }}
          />
          <span
            aria-hidden
            data-slot="forecast-marker"
            className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand ring-2 ring-card transition-[left] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{ left: `${markerLeft}%` }}
          />
        </div>
        <div className="flex items-baseline justify-between gap-2 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          <span>
            <span className="sr-only">Low </span>
            {formatValue(low)}
          </span>
          <span className="text-foreground">
            <span className="sr-only">Predicted </span>
            {formatValue(predictedValue)}
          </span>
          <span>
            <span className="sr-only">High </span>
            {formatValue(high)}
          </span>
        </div>
      </div>

      {clampedConfidence !== undefined ? (
        <div className="grid gap-1.5">
          <Progress
            value={clampedConfidence}
            aria-label={`Confidence ${clampedConfidence}%`}
            className="gap-0"
          />
          <p className="font-dotmatrix text-[0.62rem] tracking-wide text-muted-foreground uppercase">
            Confidence {clampedConfidence}%
          </p>
        </div>
      ) : null}

      {children}

      <p className="text-xs leading-relaxed font-normal text-muted-foreground">
        Likely range {formatValue(low)} – {formatValue(high)}
        {unit ? ` ${unit}` : ""}
        {time ? <span className="font-dotmatrix tabular-nums"> · {time}</span> : null}.
      </p>
    </article>
  )
}

export { ForecastCard }
