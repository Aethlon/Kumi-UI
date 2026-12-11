"use client"

import * as React from "react"
import { ArrowDownIcon as ArrowDown } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Progress } from "../progress/progress"
import { funnelMetricsVariants, type FunnelMetricsVariantProps } from "./funnel-metrics.variants"
import type { FunnelMetricsProps } from "./funnel-metrics.types"

function percent(part: number, whole: number) {
  return whole > 0 ? Math.round((part / whole) * 1000) / 10 : 0
}

/*
 * Funnel metrics - narrowing stage bars with the accounting next to each:
 * share of the top stage, step conversion, and units/percent dropped from
 * the previous stage. Bars shrink toward the brand token (the established
 * funnel-chart treatment); every number is also text beside the bar.
 */
function FunnelMetrics({
  className,
  variant,
  size,
  stages,
  label = "Funnel",
  formatValue = (v) => v.toLocaleString("en-US"),
  showDropOff = true,
  selectedId,
  onSelect,
  ...props
}: FunnelMetricsProps & FunnelMetricsVariantProps) {
  const [internalSelected, setInternalSelected] = React.useState<string | undefined>(undefined)
  const [mounted, setMounted] = React.useState(
    () =>
      typeof window !== "undefined" &&
      !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  )

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const activeId = selectedId ?? internalSelected
  const selectedIndex = Math.max(
    0,
    stages.findIndex((stage) => stage.id === activeId),
  )
  const selected = stages[selectedIndex]

  const top = stages[0]
  const bottom = stages[stages.length - 1]
  const overall = top && bottom ? percent(bottom.value, top.value) : 0

  const summary =
    stages.length === 0
      ? `${label}. No stages yet.`
      : `${label}. ${stages.length} stages from ${formatValue(top.value)} to ${formatValue(bottom.value)}, overall conversion ${overall}%.`

  return (
    <div
      data-slot="funnel-metrics"
      role="figure"
      aria-label={summary}
      className={cn(funnelMetricsVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        <span className="text-sm font-normal text-foreground">{label}</span>
        {stages.length > 1 ? (
          <Badge variant="outline" className="h-5 gap-1.5 rounded-full px-2 py-0">
            <span className="text-micro leading-none">Conversion</span>
            <span className="font-dotmatrix text-[0.65rem] leading-none text-foreground tabular-nums">
              {overall}%
            </span>
          </Badge>
        ) : null}
      </div>

      {stages.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">No funnel stages yet.</p>
      ) : (
        <>
          <ol className="grid gap-2">
            {stages.map((stage, index) => {
              const previous = stages[index - 1]
              const width = Math.max(10, percent(stage.value, top.value))
              const shareOfTop = percent(stage.value, top.value)
              const dropped = previous ? Math.max(0, previous.value - stage.value) : 0
              const droppedPct = previous ? percent(dropped, previous.value) : 0
              const stepConversion = previous ? percent(stage.value, previous.value) : null
              const isSelected = stage.id === activeId
              const alpha = Math.max(28, 88 - index * 13)
              return (
                <li key={stage.id}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`${stage.label}, ${formatValue(stage.value)}, ${shareOfTop}% of top stage${
                      stepConversion !== null
                        ? `, ${stepConversion}% step conversion, ${formatValue(dropped)} dropped (${droppedPct}%)`
                        : ", entry stage"
                    }`}
                    onClick={() => {
                      setInternalSelected(stage.id)
                      onSelect?.(stage, index)
                    }}
                    className="grid w-full min-w-0 gap-1.5 rounded-lg p-1.5 text-left outline-none transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-muted/40 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] motion-reduce:transition-none"
                  >
                    <span className="flex min-w-0 items-baseline justify-between gap-3">
                      <span className="truncate text-sm font-normal text-foreground">
                        {stage.label}
                      </span>
                      <span className="flex shrink-0 items-baseline gap-2">
                        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                          {shareOfTop}% of top
                        </span>
                        <span className="font-dotmatrix text-sm text-foreground tabular-nums">
                          {formatValue(stage.value)}
                        </span>
                      </span>
                    </span>
                    <span
                      aria-hidden
                      data-slot="funnel-metrics-bar"
                      className={cn(
                        "block h-7 rounded-md transition-[width,box-shadow] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                        isSelected && "ring-2 ring-brand/70 ring-offset-1 ring-offset-card",
                      )}
                      style={{
                        width: `${mounted ? width : 0}%`,
                        backgroundColor: `color-mix(in srgb, var(--brand) ${alpha}%, transparent)`,
                        transitionDelay: `${Math.min(index * 40, 200)}ms`,
                      }}
                    />
                    <span className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-0.5">
                      {stepConversion !== null ? (
                        <span className="text-xs font-normal text-muted-foreground">
                          <span className="font-dotmatrix text-foreground tabular-nums">
                            {stepConversion}%
                          </span>{" "}
                          step conversion
                        </span>
                      ) : (
                        <span className="text-xs font-normal text-muted-foreground">Entry stage</span>
                      )}
                      {showDropOff && previous ? (
                        <span className="inline-flex items-center gap-1 text-xs font-normal text-muted-foreground">
                          <ArrowDown size={12} weight="light" aria-hidden />
                          <span className="font-dotmatrix tabular-nums">
                            -{formatValue(dropped)} ({droppedPct}%)
                          </span>
                          dropped
                        </span>
                      ) : null}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>

          {selected ? (
            <p
              key={selected.id}
              className="s02-pop-in rounded-lg border border-border/35 bg-muted/30 px-3 py-2 text-xs font-normal text-foreground motion-reduce:animate-none"
              role="status"
            >
              {selected.label}:{" "}
              <span className="font-dotmatrix tabular-nums">{formatValue(selected.value)}</span>
              {selectedIndex > 0 ? (
                <>
                  {" "}({percent(selected.value, stages[selectedIndex - 1].value)}% of{" "}
                  {stages[selectedIndex - 1].label.toLowerCase()},{" "}
                  <span className="font-dotmatrix tabular-nums">
                    -{formatValue(Math.max(0, stages[selectedIndex - 1].value - selected.value))}
                  </span>{" "}
                  dropped)
                </>
              ) : null}
              {selected.detail ? <> - {selected.detail}</> : null}
            </p>
          ) : null}

          {stages.length > 1 ? (
            <Progress
              value={Math.min(100, Math.round(overall))}
              aria-label={`${label}: ${overall}% overall conversion`}
              className="[&_[data-slot=progress-indicator]]:bg-brand"
            />
          ) : null}
        </>
      )}
    </div>
  )
}

export { FunnelMetrics }
