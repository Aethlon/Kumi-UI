import { TrendDownIcon as TrendDown, TrendUpIcon as TrendUp } from "@kumi/icons"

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
  const formattedValue = formatValue(value, decimals)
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
        <span
          key={formattedValue}
          className="s02-pop-in inline-block font-dotmatrix text-4xl leading-none text-foreground tabular-nums motion-reduce:animate-none sm:text-5xl"
        >
          {formattedValue}
        </span>
        {unit ? <span className="font-dotmatrix text-sm text-muted-foreground">{unit}</span> : null}
        {formattedDelta && (positive || negative) ? (
          <span
            key={`${formattedDelta}-${positive ? "positive" : "negative"}`}
            data-slot="hero-metric-delta"
            data-tone={positive ? "positive" : "negative"}
            className={cn(
              "s02-pop-in inline-flex items-center gap-1 rounded-md border border-border/35 px-1.5 py-0.5 font-dotmatrix text-xs tabular-nums motion-reduce:animate-none",
              positive ? "bg-rx-emerald/15 text-rx-emerald" : "bg-rx-rose/15 text-rx-rose",
            )}
          >
            <span className="sr-only">{positive ? "increased " : "decreased "}</span>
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

      {caption ? (
        <span aria-live="polite" className="text-sm text-muted-foreground">
          {caption}
        </span>
      ) : null}
      {children}
    </div>
  )
}

export { HeroMetric }
