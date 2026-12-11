import { useEffect, useState } from "react"

import { cn } from "@kumi/utils"

import { scoreMeterVariants, type ScoreMeterVariantProps } from "./score-meter.variants"
import type { ScoreMeterProps } from "./score-meter.types"

function formatValue(value: number) {
  return Number.isInteger(value) ? String(value) : String(Math.round(value * 10) / 10)
}

function gradeFor(percent: number) {
  if (percent >= 90) return "Excellent"
  if (percent >= 75) return "Strong"
  if (percent >= 60) return "Good"
  if (percent >= 40) return "Fair"
  return "Needs work"
}

function toneFor(percent: number) {
  if (percent >= 80) return { fill: "bg-rx-emerald" }
  if (percent >= 60) return { fill: "bg-brand" }
  if (percent >= 40) return { fill: "bg-rx-amber" }
  return { fill: "bg-rx-rose" }
}

function ScoreMeter({
  value,
  min = 0,
  max = 100,
  label = "Score",
  segments = 10,
  showGrade = true,
  className,
  variant,
  size,
  ...props
}: ScoreMeterProps & ScoreMeterVariantProps) {
  const range = max - min
  const clamped = Math.min(max, Math.max(min, value))
  const percent = range > 0 ? ((clamped - min) / range) * 100 : 0
  const segmentCount = Math.max(1, Math.floor(segments))
  const filledCount = Math.round((percent / 100) * segmentCount)
  const grade = gradeFor(percent)
  const tone = toneFor(percent)
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div
      data-slot="score-meter"
      data-grade={grade}
      data-filled-count={filledCount}
      role="meter"
      aria-valuenow={clamped}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-label={label}
      aria-valuetext={`${formatValue(clamped)} of ${formatValue(max)}, ${grade}`}
      className={cn(scoreMeterVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-micro text-muted-foreground">{label}</span>
        <span className="flex items-baseline gap-2">
          {showGrade ? (
            <span className="inline-flex items-center gap-1.5 rounded-md bg-muted px-1.5 py-0.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none">
              <span aria-hidden data-grade-dot className={cn("size-1.5 shrink-0 rounded-full", tone.fill)} />
              {grade}
            </span>
          ) : null}
          <span className="font-dotmatrix text-sm text-foreground tabular-nums">
            {formatValue(clamped)}
            <span className="text-xs text-muted-foreground">/{formatValue(max)}</span>
          </span>
        </span>
      </div>
      <div aria-hidden className="flex gap-1">
        {Array.from({ length: segmentCount }, (_, index) => {
          const filled = index < filledCount
          return (
            <span
              key={index}
              data-filled={filled || undefined}
              data-segment={index}
              style={{ transitionDelay: `${Math.min(index * 25, 200)}ms` }}
              className={cn(
                "h-2.5 flex-1 rounded-full transition-[background-color,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none motion-reduce:opacity-100",
                filled ? tone.fill : "bg-muted",
                mounted ? "opacity-100" : "opacity-0",
              )}
            />
          )
        })}
      </div>
    </div>
  )
}

export { ScoreMeter }
