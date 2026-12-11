import * as React from "react"
import { GaugeIcon as Gauge } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Progress } from "../progress/progress"
import { perfCardVariants, type PerfCardVariantProps } from "./perf-card.variants"
import type { PerfCardProps } from "./perf-card.types"

function clampScore(score: number) {
  return Math.min(100, Math.max(0, Math.round(score)))
}

function gradeFor(score: number) {
  if (score >= 90) return { label: "Good", tone: "text-rx-emerald", fill: "[&_[data-slot=progress-indicator]]:bg-rx-emerald" }
  if (score >= 50)
    return { label: "Needs work", tone: "text-rx-amber", fill: "[&_[data-slot=progress-indicator]]:bg-rx-amber" }
  return { label: "Poor", tone: "text-rx-rose", fill: "[&_[data-slot=progress-indicator]]:bg-rx-rose" }
}

function PerfCard({
  className,
  variant = "default",
  size = "md",
  title = "Performance",
  url,
  metrics = [],
  measuredAt,
  emptyLabel = "No metrics measured",
  ...props
}: PerfCardProps & PerfCardVariantProps) {
  const overall =
    metrics.length > 0
      ? clampScore(metrics.reduce((sum, metric) => sum + clampScore(metric.score), 0) / metrics.length)
      : 0
  const grade = gradeFor(overall)
  /* Bars grow from zero once on mount, then tween with value changes;
     reduced motion collapses the transition to the end state. */
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMounted(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  return (
    <div
      data-slot="perf-card"
      data-grade={grade.label}
      className={cn(perfCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
            <Gauge size={16} weight="light" aria-hidden="true" className="shrink-0 text-brand" />
            <span className="truncate">{title}</span>
          </p>
          {url ? (
            <p className="truncate font-dotmatrix text-xs text-muted-foreground">{url}</p>
          ) : null}
        </div>
        {measuredAt ? (
          <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {measuredAt}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
        <p className="flex items-baseline gap-2">
          <span key={overall} data-perf-score="" className="s02-pop-in inline-block font-dotmatrix text-4xl text-foreground tabular-nums motion-reduce:animate-none">
            {overall}
          </span>
          <span className="font-dotmatrix text-xs text-muted-foreground">/ 100</span>
        </p>
        <Badge variant="outline" className={cn("font-dotmatrix text-xs", grade.tone)}>
          <span key={grade.label} className="s02-pop-in inline-block motion-reduce:animate-none">
            {grade.label}
          </span>
        </Badge>
      </div>

      <Progress
        value={mounted ? overall : 0}
        aria-label={`${title} overall score ${overall} of 100, ${grade.label}`}
        className={cn(
          "motion-reduce:[&_[data-slot=progress-indicator]]:transition-none",
          grade.fill,
        )}
      />

      {metrics.length === 0 ? (
        <p className="text-xs text-muted-foreground">{emptyLabel}</p>
      ) : (
        <ul className="s02-list-in flex flex-col gap-2.5 motion-reduce:animate-none">
          {metrics.map((metric) => {
            const score = clampScore(metric.score)
            const metricGrade = gradeFor(score)
            return (
              <li key={metric.id} data-metric={metric.id} className="flex flex-col gap-1">
                <div className="flex min-w-0 items-baseline justify-between gap-3">
                  <span className="truncate text-xs text-foreground">{metric.label}</span>
                  <span className="flex shrink-0 items-baseline gap-2">
                    {metric.value ? (
                      <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                        {metric.value}
                      </span>
                    ) : null}
                    <span
                      className={cn(
                        "font-dotmatrix text-xs tabular-nums",
                        metricGrade.tone,
                      )}
                    >
                      {score}
                    </span>
                  </span>
                </div>
                <Progress
                  value={mounted ? score : 0}
                  aria-label={`${metric.label} score ${score}`}
                  className={cn(
                    "motion-reduce:[&_[data-slot=progress-indicator]]:transition-none",
                    metricGrade.fill,
                  )}
                />
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { PerfCard }
