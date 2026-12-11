import * as React from "react"

import { cn } from "@kumi/utils"

import {
  radialGaugeArcVariants,
  radialGaugeVariants,
  type RadialGaugeArcVariantProps,
  type RadialGaugeVariantProps,
} from "./radial-gauge.variants"
import type { RadialGaugeProps } from "./radial-gauge.types"

const CENTER = 100
const RADIUS = 78
const START_DEG = 135
const SWEEP_DEG = 270

function polar(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180
  return { x: CENTER + radius * Math.cos(rad), y: CENTER + radius * Math.sin(rad) }
}

function arcPath(fromDeg: number, toDeg: number, radius: number) {
  const start = polar(fromDeg, radius)
  const end = polar(toDeg, radius)
  const largeArc = toDeg - fromDeg > 180 ? 1 : 0
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`
}

function formatValue(value: number) {
  return Number.isInteger(value) ? String(value) : String(Math.round(value * 10) / 10)
}

function autoTone(percent: number): NonNullable<RadialGaugeArcVariantProps["tone"]> {
  if (percent >= 85) return "rose"
  if (percent >= 65) return "amber"
  return "emerald"
}

/* Printed word for the auto tone, so the arc hue is never the only signal. */
function autoToneWord(percent: number) {
  if (percent >= 85) return "Critical"
  if (percent >= 65) return "Warning"
  return "OK"
}

function RadialGauge({
  value,
  min = 0,
  max = 100,
  label = "Gauge",
  unit = "%",
  ticks = 10,
  className,
  size,
  tone = "auto",
  ...props
}: RadialGaugeProps & RadialGaugeVariantProps & RadialGaugeArcVariantProps) {
  const range = max - min
  const clamped = Math.min(max, Math.max(min, value))
  const percent = range > 0 ? ((clamped - min) / range) * 100 : 0
  const resolvedTone = tone === "auto" ? autoTone(percent) : tone

  /* Mount reveal: arc and needle sweep from zero once, then track value
     changes with the same eased tween in the arc variant. */
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    if (typeof window.requestAnimationFrame !== "function") {
      setMounted(true)
      return undefined
    }
    const frame = window.requestAnimationFrame(() => setMounted(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const arcLength = (SWEEP_DEG * Math.PI * RADIUS) / 180
  const angle = START_DEG + SWEEP_DEG * (percent / 100)
  const needleTip = mounted ? polar(angle, RADIUS - 18) : polar(START_DEG, RADIUS - 18)
  const tickMarks = Array.from({ length: Math.max(0, Math.floor(ticks)) + 1 }, (_, i) => {
    const tickAngle = START_DEG + (SWEEP_DEG * i) / Math.max(1, Math.floor(ticks))
    const inner = polar(tickAngle, RADIUS - 12)
    const outer = polar(tickAngle, RADIUS - 4)
    return { inner, outer, key: i }
  })

  return (
    <div
      data-slot="radial-gauge"
      data-tone={resolvedTone}
      role="meter"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-label={label}
      aria-valuetext={`${formatValue(clamped)}${unit}`}
      className={cn(radialGaugeVariants({ size }), className)}
      {...props}
    >
      <svg viewBox="0 0 200 200" className="w-full" aria-hidden>
        <path
          d={arcPath(START_DEG, START_DEG + SWEEP_DEG, RADIUS)}
          fill="none"
          stroke="var(--muted)"
          strokeWidth={10}
          strokeLinecap="round"
        />
        <path
          d={arcPath(START_DEG, START_DEG + SWEEP_DEG, RADIUS)}
          fill="none"
          stroke="currentColor"
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={arcLength}
          strokeDashoffset={mounted ? arcLength * (1 - percent / 100) : arcLength}
          className={cn(radialGaugeArcVariants({ tone: resolvedTone }))}
        />
        {tickMarks.map((tick) => (
          <line
            key={tick.key}
            x1={tick.inner.x}
            y1={tick.inner.y}
            x2={tick.outer.x}
            y2={tick.outer.y}
            stroke="var(--border)"
            strokeWidth={1.5}
            strokeLinecap="round"
          />
        ))}
        <line
          x1={CENTER}
          y1={CENTER}
          x2={needleTip.x}
          y2={needleTip.y}
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          className="text-foreground transition-[x2,y2] duration-[var(--duration-layout)] ease-[var(--ease-smooth)]"
        />
        <circle cx={CENTER} cy={CENTER} r={5} fill="currentColor" className="text-foreground" />
      </svg>
      <p className="font-dotmatrix text-2xl text-foreground tabular-nums">
        {formatValue(clamped)}
        {unit ? <span className="text-base text-muted-foreground">{unit}</span> : null}
      </p>
      {tone === "auto" ? (
        <p className="text-micro tracking-widest text-muted-foreground uppercase">
          {autoToneWord(percent)}
        </p>
      ) : null}
      <div className="flex w-full items-baseline justify-between font-dotmatrix text-xs text-muted-foreground tabular-nums">
        <span>
          {formatValue(min)}
          {unit}
        </span>
        <span className="text-micro tracking-widest uppercase">{label}</span>
        <span>
          {formatValue(max)}
          {unit}
        </span>
      </div>
    </div>
  )
}

export { RadialGauge }
