"use client"

import * as React from "react"
import {
  ArrowRightIcon as ArrowRight,
  TrendDownIcon as TrendDown,
  TrendUpIcon as TrendUp,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Progress } from "../progress/progress"
import { flowMetricsVariants, type FlowMetricsVariantProps } from "./flow-metrics.variants"
import type { FlowMetricsProps } from "./flow-metrics.types"

function percent(part: number, whole: number) {
  return whole > 0 ? Math.round((part / whole) * 1000) / 10 : 0
}

/*
 * Flow metrics - ordered step cards joined by arrows. Each card after the
 * first states its conversion from the previous step as text (plus a trend
 * icon when a period delta exists), the header carries end-to-end
 * conversion, and selecting a card repeats its numbers in a detail line.
 * The row scrolls horizontally inside the card at narrow widths.
 */
function FlowMetrics({
  className,
  variant,
  size,
  steps,
  label = "Flow",
  formatValue = (v) => v.toLocaleString("en-US"),
  selectedId,
  onSelect,
  ...props
}: FlowMetricsProps & FlowMetricsVariantProps) {
  const [internalSelected, setInternalSelected] = React.useState<string | undefined>(undefined)
  const activeId = selectedId ?? internalSelected
  const selectedIndex = Math.max(
    0,
    steps.findIndex((step) => step.id === activeId),
  )
  const selected = steps[selectedIndex]

  const first = steps[0]
  const last = steps[steps.length - 1]
  const overall = first && last ? percent(last.value, first.value) : 0

  const summary =
    steps.length === 0
      ? `${label}. No steps yet.`
      : `${label}. ${steps.length} steps, end-to-end conversion ${overall}%. First step ${first.label} ${formatValue(first.value)}, last step ${last.label} ${formatValue(last.value)}.`

  return (
    <div
      data-slot="flow-metrics"
      role="figure"
      aria-label={summary}
      className={cn(flowMetricsVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        <span className="text-sm font-normal text-foreground">{label}</span>
        {steps.length > 1 ? (
          <Badge variant="outline" className="h-5 gap-1.5 rounded-full px-2 py-0">
            <span className="text-micro leading-none">End-to-end</span>
            <span className="font-dotmatrix text-[0.65rem] leading-none text-foreground tabular-nums">
              {overall}%
            </span>
          </Badge>
        ) : null}
      </div>

      {steps.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">No flow steps yet.</p>
      ) : (
        <>
          <div className="s02-list-in flex min-w-0 items-stretch gap-2 overflow-x-auto overscroll-x-contain pb-1">
            {steps.map((step, index) => {
              const previous = steps[index - 1]
              const conversion = previous ? percent(step.value, previous.value) : null
              const isSelected = step.id === activeId
              return (
                <React.Fragment key={step.id}>
                  {index > 0 ? (
                    <span aria-hidden className="self-center text-muted-foreground">
                      <ArrowRight size={16} weight="light" />
                    </span>
                  ) : null}
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`${step.label}, ${formatValue(step.value)}${
                      conversion !== null ? `, ${conversion}% of previous step` : ", first step"
                    }${step.delta !== undefined ? `, ${step.delta >= 0 ? "up" : "down"} ${Math.abs(step.delta)}% versus previous period` : ""}`}
                    onClick={() => {
                      setInternalSelected(step.id)
                      onSelect?.(step, index)
                    }}
                    className={cn(
                      "flex min-h-11 w-40 shrink-0 flex-col gap-1 rounded-xl border border-border/35 bg-muted/30 p-3 text-left outline-none transition-[background-color,box-shadow,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-muted/55 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none",
                      isSelected && "bg-accent/50 ring-2 ring-brand/60 ring-inset",
                    )}
                  >
                    <span className="font-dotmatrix text-[0.6rem] tracking-wide text-muted-foreground uppercase">
                      Step {index + 1}
                    </span>
                    <span className="truncate text-sm font-normal text-foreground">{step.label}</span>
                    <span className="font-dotmatrix text-xl leading-tight text-foreground tabular-nums">
                      {formatValue(step.value)}
                    </span>
                    {conversion !== null ? (
                      <span className="text-xs font-normal text-muted-foreground">
                        <span className="font-dotmatrix text-foreground tabular-nums">{conversion}%</span>{" "}
                        of previous
                      </span>
                    ) : (
                      <span className="text-xs font-normal text-muted-foreground">Entry step</span>
                    )}
                    {step.delta !== undefined ? (
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 text-xs font-normal",
                          step.delta >= 0 ? "text-rx-emerald" : "text-rx-rose",
                        )}
                      >
                        {step.delta >= 0 ? (
                          <TrendUp size={12} weight="light" aria-hidden />
                        ) : (
                          <TrendDown size={12} weight="light" aria-hidden />
                        )}
                        <span className="font-dotmatrix tabular-nums">
                          {step.delta >= 0 ? "+" : ""}
                          {step.delta}%
                        </span>
                        <span className="text-muted-foreground">vs prev. period</span>
                      </span>
                    ) : null}
                    {step.detail ? (
                      <span className="mt-1 block text-xs font-normal text-muted-foreground">
                        {step.detail}
                      </span>
                    ) : null}
                  </button>
                </React.Fragment>
              )
            })}
          </div>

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
                  {" "}({percent(selected.value, steps[selectedIndex - 1].value)}% of{" "}
                  {steps[selectedIndex - 1].label.toLowerCase()})
                </>
              ) : null}
              {selected.delta !== undefined ? (
                <>
                  , {selected.delta >= 0 ? "up" : "down"}{" "}
                  <span className="font-dotmatrix tabular-nums">{Math.abs(selected.delta)}%</span>{" "}
                  versus previous period
                </>
              ) : null}
              .
            </p>
          ) : null}

          {steps.length > 1 ? (
            <Progress
              value={Math.min(100, Math.round(overall))}
              aria-label={`${label}: ${overall}% end-to-end conversion`}
              className="[&_[data-slot=progress-indicator]]:bg-brand"
            />
          ) : null}
        </>
      )}
    </div>
  )
}

export { FlowMetrics }
