import { MinusIcon as Minus, TrendDownIcon as TrendDown, TrendUpIcon as TrendUp } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import {
  calloutStatsVariants,
  type CalloutStatsVariantProps,
} from "./callout-stats.variants"
import type { CalloutStatsProps } from "./callout-stats.types"

const COLUMN_CLASS: Record<number, string> = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
}

function formatValue(value: number | string) {
  return typeof value === "number" ? value.toLocaleString("en-US") : value
}

function CalloutStats({
  className,
  variant,
  size,
  stats,
  ariaLabel,
  ...props
}: CalloutStatsProps & CalloutStatsVariantProps) {
  const columnsClass = COLUMN_CLASS[Math.min(stats.length, 4)] ?? "sm:grid-cols-3"

  return (
    <div
      data-slot="callout-stats"
      data-count={stats.length}
      aria-label={ariaLabel}
      className={cn(calloutStatsVariants({ variant, size }), className)}
      {...props}
    >
      {stats.length === 0 ? (
        <p
          data-slot="callout-stats-empty"
          className="text-sm font-normal text-muted-foreground"
        >
          No callout stats to show.
        </p>
      ) : (
        <div
          className={cn(
            "s02-list-in grid grid-cols-1 gap-5 min-[420px]:grid-cols-2",
            columnsClass,
          )}
        >
          {stats.map((stat, index) => {
            const DirectionIcon =
              stat.deltaDirection === "up"
                ? TrendUp
                : stat.deltaDirection === "down"
                  ? TrendDown
                  : Minus
            return (
              <div
                key={stat.id}
                data-slot="callout-stat"
                className={cn(
                  "min-w-0 border-border/35 sm:border-l sm:pl-5 sm:first:border-l-0 sm:first:pl-0",
                  index === 0 && "border-l-0 pl-0",
                )}
              >
                <p className="text-xs font-normal tracking-wide text-muted-foreground uppercase">
                  {stat.label}
                </p>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span
                    key={String(stat.value)}
                    className="s02-overlay-in font-dotmatrix text-3xl text-foreground tabular-nums sm:text-4xl"
                  >
                    {formatValue(stat.value)}
                  </span>
                  {stat.unit ? (
                    <span className="text-sm font-normal text-muted-foreground">
                      {stat.unit}
                    </span>
                  ) : null}
                  {stat.delta ? (
                    <Badge
                      variant="secondary"
                      className="gap-0.5 font-dotmatrix text-[0.65rem] tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                    >
                      <DirectionIcon size={12} weight="light" aria-hidden />
                      {stat.delta}
                    </Badge>
                  ) : null}
                </div>
                {stat.caption ? (
                  <p className="mt-1 text-xs font-normal text-muted-foreground">
                    {stat.caption}
                  </p>
                ) : null}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export { CalloutStats }
