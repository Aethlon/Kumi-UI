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
  if (percent >= 80) return { fill: "bg-rx-emerald", text: "text-rx-emerald" }
  if (percent >= 60) return { fill: "bg-brand", text: "text-brand" }
  if (percent >= 40) return { fill: "bg-rx-amber", text: "text-rx-amber" }
  return { fill: "bg-rx-rose", text: "text-rx-rose" }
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

  return (
    <div
      data-slot="score-meter"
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
            <span
              className={cn(
                "rounded-md bg-muted px-1.5 py-0.5 text-xs font-normal",
                tone.text,
              )}
            >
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
              className={cn(
                "h-2.5 flex-1 rounded-full transition-colors duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
                filled ? tone.fill : "bg-muted",
              )}
            />
          )
        })}
      </div>
    </div>
  )
}

export { ScoreMeter }
