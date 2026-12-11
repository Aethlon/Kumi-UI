import * as React from "react"

import { cn } from "@kumi/utils"

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  )
}

/*
 * Tweened readout: starts on the mount value, then rolls to the next value
 * over 350ms with ease-out when the value prop changes. Reduced motion
 * settles instantly. Cleanup cancels the frame on unmount/re-target.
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
      const elapsed = Date.now() - startedAt
      const t = Math.min(1, elapsed / durationMs)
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

function Gauge({
  value,
  label,
  className,
}: {
  value: number
  label?: string
  className?: string
}) {
  const clamped = Math.min(100, Math.max(0, value))
  const arcLength = Math.PI * 90
  const displayValue = useTweenedNumber(clamped)
  const [mounted, setMounted] = React.useState(prefersReducedMotion)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div
      data-slot="gauge"
      role="meter"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuetext={`${Math.round(clamped)}%`}
      aria-label={label ?? "Gauge"}
      data-mounted={mounted || undefined}
      className={cn("relative w-full max-w-52", className)}
    >
      <svg viewBox="0 0 200 104" className="w-full" aria-hidden>
        <path
          d="M 10 100 A 90 90 0 0 1 190 100"
          fill="none"
          stroke="var(--muted)"
          strokeWidth={12}
          strokeLinecap="round"
        />
        <path
          d="M 10 100 A 90 90 0 0 1 190 100"
          fill="none"
          stroke="var(--chart-2)"
          strokeWidth={12}
          strokeLinecap="round"
          strokeDasharray={arcLength}
          strokeDashoffset={mounted ? arcLength * (1 - clamped / 100) : arcLength}
          style={{ transition: "stroke-dashoffset var(--duration-layout) var(--ease-smooth)" }}
        />
      </svg>
      {/* Readout sits in the open bottom of the arc: no needle, no overlap. */}
      <div className="pointer-events-none -mt-9 text-center leading-none">
        <p className="font-dotmatrix text-2xl text-foreground tabular-nums">
          {Math.round(displayValue)}%
        </p>
      </div>
      {label ? <p className="mt-1.5 text-center text-micro">{label}</p> : null}
    </div>
  )
}

export { Gauge }
