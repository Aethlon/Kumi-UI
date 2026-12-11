import {
  MinusIcon as Minus,
  SparkleIcon as Sparkle,
  TrendDownIcon as TrendDown,
  TrendUpIcon as TrendUp,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Sparkline } from "../sparkline/sparkline"
import {
  highlightsCardVariants,
  type HighlightsCardVariantProps,
} from "./highlights-card.variants"
import type { HighlightsCardProps } from "./highlights-card.types"

function formatValue(value: number | string) {
  return typeof value === "number" ? value.toLocaleString("en-US") : value
}

function HighlightsCard({
  className,
  variant,
  size,
  stats,
  heading = "Highlights",
  description,
  emptyMessage = "No highlights to show.",
  ...props
}: HighlightsCardProps & HighlightsCardVariantProps) {
  return (
    <div
      data-slot="highlights-card"
      className={cn(highlightsCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-rx-amber"
        >
          <Sparkle size={16} weight="light" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-foreground">{heading}</h3>
          {description ? (
            <p className="mt-0.5 text-sm font-normal text-muted-foreground">{description}</p>
          ) : null}
        </div>
      </div>

      {stats.length === 0 ? (
        <p
          data-slot="highlights-card-empty"
          className="mt-4 rounded-lg border border-dashed border-border/35 px-3 py-4 text-sm font-normal text-muted-foreground"
        >
          {emptyMessage}
        </p>
      ) : (
        <div
          key={stats.map((stat) => `${stat.id}:${String(stat.value)}`).join("|")}
          className="s02-list-in mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {stats.map((stat) => {
            const DirectionIcon =
              stat.deltaDirection === "up"
                ? TrendUp
                : stat.deltaDirection === "down"
                  ? TrendDown
                  : Minus
            return (
              <div key={stat.id} data-slot="highlight-stat" className="min-w-0">
                <p className="text-xs font-normal tracking-wide text-muted-foreground uppercase">
                  {stat.label}
                </p>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="font-dotmatrix text-2xl text-foreground tabular-nums">
                    {formatValue(stat.value)}
                  </span>
                  {stat.unit ? (
                    <span className="text-xs font-normal text-muted-foreground">{stat.unit}</span>
                  ) : null}
                  {stat.delta ? (
                    <Badge
                      variant="secondary"
                      className="gap-0.5 font-dotmatrix text-[0.65rem] tabular-nums"
                    >
                      <DirectionIcon size={12} weight="light" aria-hidden />
                      {stat.deltaDirection ? (
                        <span className="sr-only">
                          Trend {stat.deltaDirection === "up" ? "up" : stat.deltaDirection === "down" ? "down" : "flat"}:
                        </span>
                      ) : null}
                      {stat.delta}
                    </Badge>
                  ) : null}
                </div>
                {stat.spark && stat.spark.length > 1 ? (
                  <Sparkline
                    data={stat.spark}
                    label={`${stat.label} trend`}
                    className="mt-2 h-8"
                  />
                ) : null}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export { HighlightsCard }
