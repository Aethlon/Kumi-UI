import * as React from "react"
import { ArrowClockwiseIcon as ArrowClockwise, SparkleIcon as Sparkle } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import {
  generatedChartCardVariants,
  type GeneratedChartCardVariantProps,
} from "./generated-chart-card.variants"
import type { GeneratedChartCardProps } from "./generated-chart-card.types"

const VIEW_WIDTH = 336
const BASELINE = 148
const TOP = 8
const CHART_HEIGHT = BASELINE - TOP

function safeValue(value: number) {
  return Number.isFinite(value) && value > 0 ? value : 0
}

function GeneratedChartCard({
  title,
  data,
  insight,
  range,
  unit,
  valueFormatter,
  badgeLabel = "AI",
  onRegenerate,
  regenerateLabel = "Regenerate",
  isRegenerating = false,
  variant,
  size,
  className,
  ...props
}: GeneratedChartCardProps & GeneratedChartCardVariantProps) {
  const headingId = React.useId()
  const insightId = React.useId()
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)

  const formatValue = React.useCallback(
    (value: number) => {
      if (valueFormatter) return valueFormatter(value)
      const formatted = value.toLocaleString(undefined, {
        maximumFractionDigits: 1,
      })
      return unit ? `${formatted} ${unit}` : formatted
    },
    [unit, valueFormatter],
  )

  const values = React.useMemo(() => data.map((datum) => safeValue(datum.value)), [data])
  const maxValue = values.length ? Math.max(...values, 1) : 1
  const maxIndex = values.indexOf(Math.max(...values))
  const explicitIndex = data.findIndex((datum) => datum.highlighted)
  const highlightIndex = explicitIndex >= 0 ? explicitIndex : maxIndex
  const highlight = data[highlightIndex]

  const summary = highlight
    ? `${title}: ${highlight.label} leads at ${formatValue(values[highlightIndex] ?? 0)} of ${data.length} points`
    : `${title}: no data`

  const clampedActive =
    activeIndex !== null && activeIndex < data.length ? activeIndex : null

  return (
    <section
      data-slot="generated-chart-card"
      aria-labelledby={headingId}
      aria-busy={isRegenerating || undefined}
      className={cn(generatedChartCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3
            id={headingId}
            title={title}
            className="truncate text-sm font-semibold text-foreground"
          >
            {title}
          </h3>
          {insight ? (
            <p
              id={insightId}
              className="mt-1 line-clamp-2 text-sm leading-snug font-normal text-muted-foreground"
            >
              {insight}
            </p>
          ) : null}
        </div>
        <Badge
          variant="outline"
          className="shrink-0 gap-1 border-border/35 bg-muted/50 font-dotmatrix text-[0.65rem] tracking-widest text-brand uppercase"
        >
          <Sparkle size={12} weight="light" aria-hidden />
          {badgeLabel}
        </Badge>
      </div>

      <div className="mt-4">
        {data.length === 0 ? (
          <p className="py-8 text-center text-sm font-normal text-muted-foreground">
            No data to chart yet.
          </p>
        ) : (
          <>
            <svg
              role="img"
              aria-label={summary}
              aria-describedby={insight ? insightId : undefined}
              viewBox={`0 0 ${VIEW_WIDTH} ${BASELINE + 4}`}
              className="block h-auto w-full"
              focusable="false"
            >
              <title>{summary}</title>
              {[0.25, 0.5, 0.75].map((fraction) => {
                const y = BASELINE - CHART_HEIGHT * fraction
                return (
                  <line
                    key={fraction}
                    x1={0}
                    x2={VIEW_WIDTH}
                    y1={y}
                    y2={y}
                    className="stroke-border/45"
                    strokeWidth={1}
                    strokeDasharray="2 4"
                  />
                )
              })}
              <line
                x1={0}
                x2={VIEW_WIDTH}
                y1={BASELINE}
                y2={BASELINE}
                className="stroke-border"
                strokeWidth={1}
              />
              {data.map((datum, index) => {
                const value = values[index] ?? 0
                const ratio = value > 0 ? Math.max(0.02, value / maxValue) : 0
                const slotWidth = VIEW_WIDTH / data.length
                const barWidth = Math.min(36, slotWidth * 0.62)
                const x = slotWidth * index + (slotWidth - barWidth) / 2
                const isHighlighted = index === highlightIndex
                const isActive = index === clampedActive
                const isDimmed = clampedActive !== null && !isActive
                const barTop = BASELINE - CHART_HEIGHT * ratio
                return (
                  <g
                    key={`${datum.label}-${index}`}
                    data-slot="generated-chart-bar"
                    data-label={datum.label}
                    data-value={value}
                    data-highlighted={isHighlighted || undefined}
                    data-active={isActive || undefined}
                    tabIndex={0}
                    role="img"
                    aria-label={`${datum.label}: ${formatValue(value)}`}
                    className="group/bar cursor-pointer outline-none"
                    onMouseEnter={() => setActiveIndex(index)}
                    onMouseLeave={() => setActiveIndex(null)}
                    onFocus={() => setActiveIndex(index)}
                    onBlur={() => setActiveIndex(null)}
                  >
                    <title>{`${datum.label}: ${formatValue(value)}`}</title>
                    <rect
                      x={x}
                      y={TOP}
                      width={barWidth}
                      height={CHART_HEIGHT}
                      rx={4}
                      className={cn(
                        "transition-[transform,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                        isHighlighted
                          ? "fill-brand"
                          : isActive
                            ? "fill-chart-2"
                            : "fill-muted-foreground/45",
                        isDimmed && "opacity-35",
                      )}
                      style={{
                        transform: `scaleY(${ratio})`,
                        transformOrigin: "bottom",
                        transformBox: "fill-box",
                        transitionDelay: `${Math.min(index * 30, 180)}ms`,
                      }}
                      stroke={isActive ? "var(--ring)" : undefined}
                      strokeWidth={isActive ? 2 : undefined}
                    />
                    {isActive ? (
                      <text
                        x={x + barWidth / 2}
                        y={Math.max(14, barTop - 6)}
                        textAnchor="middle"
                        className="fill-foreground font-dotmatrix text-[0.625rem] tabular-nums"
                      >
                        {formatValue(value)}
                      </text>
                    ) : null}
                  </g>
                )
              })}
            </svg>

            <div aria-hidden className="mt-1.5 flex w-full">
              {data.map((datum, index) => (
                <span
                  key={`${datum.label}-${index}`}
                  title={datum.label}
                  className={cn(
                    "min-w-0 flex-1 truncate px-0.5 text-center font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase tabular-nums",
                    index === clampedActive && "text-foreground",
                    index === highlightIndex && "text-brand",
                  )}
                >
                  {datum.label}
                </span>
              ))}
            </div>

            <ul className="sr-only">
              {data.map((datum, index) => (
                <li key={`${datum.label}-${index}`}>
                  {datum.label}: {formatValue(values[index] ?? 0)}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <div className="mt-3 flex min-w-0 items-center justify-between gap-2 border-t border-border/35 pt-3">
        {range ? (
          <p
            title={range}
            className="min-w-0 truncate font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase tabular-nums"
          >
            {range}
          </p>
        ) : (
          <span />
        )}
        {onRegenerate ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onRegenerate}
            disabled={isRegenerating}
            className="min-h-11 shrink-0 text-muted-foreground hover:text-foreground"
          >
            <ArrowClockwise
              size={14}
              weight="light"
              aria-hidden
              data-icon="inline-start"
            />
            {isRegenerating ? "Regenerating…" : regenerateLabel}
          </Button>
        ) : null}
      </div>
    </section>
  )
}

export { GeneratedChartCard }
