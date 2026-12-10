import { TrendDown, TrendUp } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Sparkline } from "../sparkline/sparkline"
import { heroMetricVariants, type HeroMetricVariantProps } from "./hero-metric.variants"
import type { HeroMetricProps } from "./hero-metric.types"

function formatValue(value: number | string, decimals?: number) {
  if (typeof value === "string") return value
  if (!Number.isFinite(value)) return "—"
  const places =
    decimals ??
    (Number.isInteger(value) ? 0 : Math.min(4, String(value).split(".")[1]?.length ?? 0))
  return value.toLocaleString("en-US", {
    minimumFractionDigits: places,
    maximumFractionDigits: places,
  })
}

function HeroMetric({
  className,
  variant = "default",
  size = "md",
  label,
  value,
  unit,
  decimals,
  data,
  sparklineLabel,
  delta,
  deltaUnit = "%",
  caption,
  children,
  ...props
}: HeroMetricProps & HeroMetricVariantProps) {
  const positive = delta !== undefined && delta > 0
  const negative = delta !== undefined && delta < 0
  const formattedDelta =
    delta === undefined
      ? null
      : `${delta > 0 ? "+" : ""}${delta.toLocaleString("en-US", {
          minimumFractionDigits: Number.isInteger(delta) ? 0 : 1,
          maximumFractionDigits: 2,
        })}${deltaUnit}`

  return (
    <div
      data-slot="hero-metric"
      className={cn(heroMetricVariants({ variant, size }), className)}
      {...props}
    >
      <span className="text-xs tracking-wide text-muted-foreground uppercase">{label}</span>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-dotmatrix text-4xl leading-none text-foreground tabular-nums sm:text-5xl">
          {formatValue(value, decimals)}
        </span>
        {unit ? <span className="font-dotmatrix text-sm text-muted-foreground">{unit}</span> : null}
        {formattedDelta && (positive || negative) ? (
          <span
            data-slot="hero-metric-delta"
            data-tone={positive ? "positive" : "negative"}
            className={cn(
              "inline-flex items-center gap-1 rounded-md border border-border/35 px-1.5 py-0.5 font-dotmatrix text-xs tabular-nums",
              positive ? "bg-rx-emerald/15 text-rx-emerald" : "bg-rx-rose/15 text-rx-rose",
            )}
          >
            {positive ? (
              <TrendUp size={16} weight="light" aria-hidden="true" />
            ) : (
              <TrendDown size={16} weight="light" aria-hidden="true" />
            )}
            {formattedDelta}
          </span>
        ) : null}
      </div>

      {data && data.length > 0 ? (
        <Sparkline data={data} label={sparklineLabel ?? `${label} trend`} className="h-14" />
      ) : null}

      {caption ? <span className="text-sm text-muted-foreground">{caption}</span> : null}
      {children}
    </div>
  )
}

export { HeroMetric }
