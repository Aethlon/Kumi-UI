import { TrendDownIcon as TrendDown, TrendUpIcon as TrendUp } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { metricStripVariants, type MetricStripVariantProps } from "./metric-strip.variants"
import type { MetricStripItem, MetricStripProps } from "./metric-strip.types"

function formatValue(item: MetricStripItem) {
  const { value, decimals } = item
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

function MetricStrip({
  className,
  variant = "default",
  size = "md",
  metrics = [],
  emptyLabel = "No metrics yet.",
  ...props
}: MetricStripProps & MetricStripVariantProps) {
  if (metrics.length === 0) {
    return (
      <div
        data-slot="metric-strip"
        className={cn(metricStripVariants({ variant, size }), className)}
      >
        <p className="w-full px-3 text-sm text-muted-foreground">{emptyLabel}</p>
      </div>
    )
  }

  return (
    <dl
      data-slot="metric-strip"
      className={cn(metricStripVariants({ variant, size }), className)}
      {...props}
    >
      {metrics.map((item, index) => (
        <div
          key={item.id}
          data-metric-strip-cell={item.id}
          className={cn(
            "min-w-[8.5rem] flex-1 rounded-md px-3 py-1 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/40 focus-within:bg-muted/40",
            index > 0 && "border-border/35 sm:border-l",
          )}
        >
          <dt className="text-xs tracking-wide text-muted-foreground uppercase">{item.label}</dt>
          <dd className="mt-0.5 flex flex-wrap items-baseline gap-x-2">
            <span
              className={cn(
                "font-dotmatrix text-foreground tabular-nums",
                size === "sm" ? "text-lg" : "text-xl",
              )}
            >
              {formatValue(item)}
            </span>
            {item.unit ? (
              <span className="text-xs text-muted-foreground">{item.unit}</span>
            ) : null}
            {item.delta !== undefined && item.delta !== 0 ? (
              <span
                data-delta-direction={item.delta > 0 ? "up" : "down"}
                className={cn(
                  "inline-flex items-center gap-0.5 font-dotmatrix text-xs tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  item.delta > 0 ? "text-rx-emerald" : "text-rx-rose",
                )}
              >
                <span className="sr-only">{item.delta > 0 ? "increased " : "decreased "}</span>
                {item.delta > 0 ? (
                  <TrendUp size={16} weight="light" aria-hidden="true" />
                ) : (
                  <TrendDown size={16} weight="light" aria-hidden="true" />
                )}
                {`${item.delta > 0 ? "+" : ""}${item.delta.toLocaleString("en-US", {
                  minimumFractionDigits: Number.isInteger(item.delta) ? 0 : 1,
                  maximumFractionDigits: 2,
                })}%`}
              </span>
            ) : null}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export { MetricStrip }
