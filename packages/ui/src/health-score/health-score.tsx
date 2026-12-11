import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { HeartbeatIcon as Heartbeat } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"
import { healthScoreVariants, type HealthScoreVariantProps } from "./health-score.variants"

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
function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  )
}

/*
 * Tweened readout: starts on the mount value, then rolls to the next value
 * over 350ms with ease-out when the score changes. Reduced motion settles
 * instantly. Cleanup cancels the frame on unmount/re-target.
 */
function useTweenedNumber(target: number, durationMs = 350) {
  const [display, setDisplay] = React.useState(target)
  const displayRef = React.useRef(target)
  const targetRef = React.useRef(target)

  React.useEffect(() => {
    const from = displayRef.current
    const to = target
    targetRef.current = to
    if (from === to) return
    if (prefersReducedMotion()) {
      displayRef.current = to
      setDisplay(to)
      return
    }
    let raf = 0
    const startedAt = Date.now()
    const tick = () => {
      const t = Math.min(1, (Date.now() - startedAt) / durationMs)
      const eased = 1 - Math.pow(1 - t, 3)
      const next = from + (to - from) * eased
      displayRef.current = next
      setDisplay(next)
      if (t < 1 && targetRef.current === to) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, durationMs])

  return display
}

function HealthScoreBreakdownRow({
  label,
  score,
  index,
}: {
  label: string
  score: number
  index: number
}) {
  const itemScore = Math.min(100, Math.max(0, score))
  const displayScore = useTweenedNumber(itemScore)
  const [mounted, setMounted] = React.useState(prefersReducedMotion)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <li className="flex min-w-0 items-center gap-3">
      <span className="min-w-0 flex-1 truncate text-xs font-normal text-muted-foreground">{label}</span>
      <span aria-hidden className="h-1.5 w-24 shrink-0 overflow-hidden rounded-full bg-muted sm:w-32">
        <span
          data-slot="health-score-breakdown-bar"
          className={cn(
            "block h-full transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            itemScore >= 75 ? "bg-brand" : itemScore >= 40 ? "bg-rx-amber" : "bg-rx-rose",
          )}
          style={{
            width: `${mounted ? itemScore : 0}%`,
            transitionDelay: `${Math.min(index * 40, 200)}ms`,
          }}
        />
      </span>
      <span className="w-7 shrink-0 text-right font-dotmatrix text-xs tabular-nums text-foreground">
        {Math.round(displayScore)}
      </span>
    </li>
  )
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
  const displayScore = useTweenedNumber(clamped)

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
            key={grade}
            className={cn(
              "s02-pop-in shrink-0 rounded-md border border-border/35 px-1.5 py-0.5 font-dotmatrix text-xs tabular-nums motion-reduce:animate-none",
              grade === "D" || grade === "F" ? "text-rx-rose" : grade === "C" ? "text-rx-amber" : "text-foreground",
            )}
          >
            GRADE {grade}
          </span>
        ) : null}
      </div>
      <div className="flex min-w-0 items-baseline gap-1.5">
        <p className="font-dotmatrix text-3xl tabular-nums text-foreground">{Math.round(displayScore)}</p>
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
          {breakdown.map((item, index) => (
            <HealthScoreBreakdownRow key={item.label} label={item.label} score={item.score} index={index} />
          ))}
        </ul>
      ) : null}
    </div>
  )
}
export { HealthScore }
