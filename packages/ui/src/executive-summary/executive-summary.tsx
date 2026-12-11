import * as React from "react"
import {
  ArrowRightIcon as ArrowRight,
  ChartBarIcon as ChartBar,
  TrendDownIcon as TrendDown,
  TrendUpIcon as TrendUp,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import {
  executiveSummaryVariants,
  type ExecutiveSummaryVariantProps,
} from "./executive-summary.variants"
import type {
  ExecutiveMetric,
  ExecutiveSummaryProps,
} from "./executive-summary.types"

function TrendGlyph({ trend }: { trend: ExecutiveMetric["trend"] }) {
  if (trend === "up") {
    return (
      <TrendUp size={12} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
    )
  }
  if (trend === "down") {
    return (
      <TrendDown size={12} weight="light" aria-hidden className="shrink-0 text-rx-rose" />
    )
  }
  return (
    <span aria-hidden className="shrink-0 font-dotmatrix text-muted-foreground">
      —
    </span>
  )
}

const TREND_WORD: Record<NonNullable<ExecutiveMetric["trend"]>, string> = {
  up: "up",
  down: "down",
  flat: "flat",
}

function ExecutiveSummary({
  title = "Executive summary",
  headline,
  summary,
  metrics = [],
  highlights = [],
  meta,
  actionLabel = "Read the full summary",
  onAction,
  variant,
  density,
  className,
  ...props
}: ExecutiveSummaryProps & ExecutiveSummaryVariantProps) {
  const [actionCount, setActionCount] = React.useState(0)

  function handleAction() {
    setActionCount((value) => value + 1)
    onAction?.()
  }

  return (
    <div
      data-slot="executive-summary"
      className={cn(
        executiveSummaryVariants({ variant, density }),
        "flex flex-col gap-4",
        className,
      )}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <ChartBar
          size={16}
          weight="light"
          aria-hidden
          className="shrink-0 text-muted-foreground"
        />
        <p className="text-sm font-semibold text-foreground">{title}</p>
        <Badge
          variant="secondary"
          className="shrink-0 font-dotmatrix text-[0.6rem] tracking-widest uppercase"
        >
          Key numbers
        </Badge>
        {meta ? (
          <span className="ml-auto font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
            {meta}
          </span>
        ) : null}
      </div>

      <div className="min-w-0">
        <p className="text-xl leading-snug font-semibold break-words text-foreground">
          {headline}
        </p>
        {summary ? (
          <p className="mt-2 max-w-prose text-sm leading-6 font-normal break-words text-muted-foreground">
            {summary}
          </p>
        ) : null}
      </div>

      {metrics.length > 0 ? (
        <ul className="s02-list-in grid grid-cols-2 gap-2 lg:grid-cols-4">
          {metrics.map((metric) => {
            const trend = metric.trend ?? "flat"
            return (
              <li
                key={metric.id}
                data-slot="executive-summary-metric"
                data-trend={trend}
                className="min-w-0 rounded-lg border border-border/35 bg-muted/35 px-3 py-2.5"
              >
                <p className="truncate font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
                  {metric.label}
                </p>
                <p className="mt-1 truncate font-dotmatrix text-lg font-medium text-foreground tabular-nums">
                  {metric.value}
                </p>
                {metric.delta ? (
                  <p className="mt-1 flex items-center gap-1.5 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
                    <TrendGlyph trend={trend} />
                    <span className="sr-only">Trend {TREND_WORD[trend]}:</span>
                    <span className="truncate">{metric.delta}</span>
                  </p>
                ) : null}
              </li>
            )
          })}
        </ul>
      ) : null}

      {highlights.length > 0 ? (
        <ul className="s02-list-in grid gap-1.5">
          {highlights.map((highlight, index) => (
            <li
              key={index}
              data-slot="executive-summary-highlight"
              className="flex min-w-0 items-start gap-2 text-sm font-normal break-words text-muted-foreground"
            >
              <span
                aria-hidden
                className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-brand"
              />
              <span className="min-w-0">{highlight}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {onAction ? (
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            size="sm"
            onClick={handleAction}
            className="min-h-11 gap-1.5"
          >
            {actionLabel}
            <ArrowRight size={12} weight="light" aria-hidden data-icon="inline-end" />
          </Button>
          {actionCount > 0 ? (
            <span
              key={actionCount}
              role="status"
              className="s02-overlay-in font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
            >
              Opened ×{actionCount}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

export { ExecutiveSummary }
