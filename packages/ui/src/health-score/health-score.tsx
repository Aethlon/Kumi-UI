import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"
import { Heartbeat } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"
export const healthScoreVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-2 text-xs",
        default: "",
        lg: "gap-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type HealthScoreVariantProps = VariantProps<typeof healthScoreVariants>

const FILL_TONE = {
  brand: "bg-brand",
  foreground: "bg-foreground",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
  sky: "bg-rx-sky",
  violet: "bg-rx-violet",
  muted: "bg-muted-foreground/50",
} as const

type MeterTone = keyof typeof FILL_TONE


export interface HealthScoreBreakdownItem {
  /** Area name, e.g. "Latency". */
  label: string
  /** Sub-score for the area, 0-100. */
  score: number
}

export interface HealthScoreProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card title. */
  label?: string
  /** Overall score, 0-100. The grade is derived from it. */
  score: number
  /** Optional per-area sub-scores shown as mini bars. */
  breakdown?: HealthScoreBreakdownItem[]
  /** Shows the grade chip. Defaults to true. */
  showGrade?: boolean
}
function gradeFor(score: number) {
  if (score >= 90) return "A"
  if (score >= 75) return "B"
  if (score >= 60) return "C"
  if (score >= 40) return "D"
  return "F"
}

function HealthScore({
  label = "System health",
  score,
  breakdown,
  showGrade = true,
  variant,
  size,
  className,
  ...props
}: HealthScoreProps & HealthScoreVariantProps) {
  const clamped = Math.min(100, Math.max(0, score))
  const grade = gradeFor(clamped)
  const fillTone: MeterTone = clamped >= 75 ? "brand" : clamped >= 40 ? "amber" : "rose"
  const meterValue = clamped
  const meterMax = 100
  const meterLabel = label
  const meterValueText = `Health score ${Math.round(clamped)} out of 100, grade ${grade}`
  const tickPercent = undefined

  return (
    <div
      data-slot="health-score"
      data-tone={fillTone}
      data-grade={grade}
      className={cn(healthScoreVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Heartbeat size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        {showGrade ? (
          <span
            className={cn(
              "shrink-0 rounded-md border border-border/35 px-1.5 py-0.5 font-dotmatrix text-xs tabular-nums",
              grade === "D" || grade === "F" ? "text-rx-rose" : grade === "C" ? "text-rx-amber" : "text-foreground",
            )}
          >
            GRADE {grade}
          </span>
        ) : null}
      </div>
      <div className="flex min-w-0 items-baseline gap-1.5">
        <p className="font-dotmatrix text-3xl tabular-nums text-foreground">{Math.round(clamped)}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">/ 100</p>
      </div>
      <ProgressPrimitive.Root
        role="meter"
        value={meterValue}
        min={0}
        max={meterMax}
        aria-label={meterLabel}
        aria-valuetext={meterValueText}
        className="w-full"
      >
        <ProgressTrack className="h-2">
          <ProgressIndicator
            className={cn(FILL_TONE[fillTone], "motion-reduce:transition-none [&>span]:hidden")}
          />
          {tickPercent !== undefined ? (
            <span
              aria-hidden
              className="absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-foreground/70"
              style={{ left: `${tickPercent}%` }}
            />
          ) : null}
        </ProgressTrack>
      </ProgressPrimitive.Root>
      {breakdown && breakdown.length > 0 ? (
        <ul className="grid gap-1.5 border-t border-border/35 pt-3">
          {breakdown.map((item) => {
            const itemScore = Math.min(100, Math.max(0, item.score))
            return (
              <li key={item.label} className="flex min-w-0 items-center gap-3">
                <span className="min-w-0 flex-1 truncate text-xs font-normal text-muted-foreground">{item.label}</span>
                <span aria-hidden className="h-1.5 w-24 shrink-0 overflow-hidden rounded-full bg-muted sm:w-32">
                  <span
                    className={cn("block h-full transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none", itemScore >= 75 ? "bg-brand" : itemScore >= 40 ? "bg-rx-amber" : "bg-rx-rose")}
                    style={{ width: `${itemScore}%` }}
                  />
                </span>
                <span className="w-7 shrink-0 text-right font-dotmatrix text-xs tabular-nums text-foreground">
                  {Math.round(itemScore)}
                </span>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}
export { HealthScore }
