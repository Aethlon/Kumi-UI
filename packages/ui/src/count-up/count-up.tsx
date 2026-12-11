import { useEffect, useRef, useState } from "react"

import { cn } from "@kumi/utils"

/* CountUp - eased numeric tween (no springs) with a reserved line box:
   the final formatted value sits invisibly under the animated one in the
   same grid cell, so the digits can grow without moving anything around
   them. Strings (durations, padded IDs) render as-is. */

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState<boolean>(prefersReducedMotion)
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])
  return reduced
}

function formatValue(value: number, decimals: number, separator: string) {
  const fixed = Math.abs(value).toFixed(decimals)
  const [integer, fraction] = fixed.split(".")
  const grouped =
    separator && integer ? integer.replace(/\B(?=(\d{3})+(?!\d))/g, separator) : integer
  const sign = value < 0 && Number(fixed) !== 0 ? "-" : ""
  return `${sign}${grouped}${fraction ? `.${fraction}` : ""}`
}

interface CountUpProps {
  value: number | string
  /** Value the tween starts from. Default: 0. */
  start?: number
  /** Seconds for one count. Default: 1.4. */
  duration?: number
  decimals?: number
  /** Thousands separator. Pass "" to disable grouping. Default: ",". */
  separator?: string
  prefix?: string
  suffix?: string
  /** Continuously loop the count animation. */
  loop?: boolean
  /** Pause in milliseconds after reaching value before restarting. Default: 2200. */
  loopDelayMs?: number
  className?: string
}

function CountUp({
  value,
  start = 0,
  duration = 1.4,
  decimals = 0,
  separator = ",",
  prefix = "",
  suffix = "",
  loop = false,
  loopDelayMs = 2200,
  className,
}: CountUpProps) {
  const numeric = typeof value === "number"
  const reduceMotion = usePrefersReducedMotion()
  const safeDecimals = Math.max(0, Math.min(6, Math.floor(decimals) || 0))
  const [display, setDisplay] = useState(start)
  const [run, setRun] = useState(0)
  const [paused, setPaused] = useState(false)
  const frameRef = useRef(0)
  const fromRef = useRef(start)

  const finalText = numeric
    ? `${prefix}${formatValue(value, safeDecimals, separator)}${suffix}`
    : value
  const shown = numeric && reduceMotion ? value : display
  const complete = numeric && shown === value

  useEffect(() => {
    if (!numeric) return
    if (reduceMotion) {
      fromRef.current = value
      setDisplay(value)
      return
    }
    const from = fromRef.current
    const durationMs = Math.max(1, duration * 1000)
    let startTime: number | null = null
    const tick = (now: number) => {
      if (startTime === null) startTime = now
      const progress = Math.min((now - startTime) / durationMs, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const next = progress >= 1 ? value : from + (value - from) * eased
      fromRef.current = next
      setDisplay(next)
      if (progress < 1) frameRef.current = requestAnimationFrame(tick)
    }
    frameRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameRef.current)
  }, [value, numeric, duration, reduceMotion, run])

  useEffect(() => {
    if (!loop || paused || reduceMotion || !complete) return
    const timer = window.setTimeout(() => {
      fromRef.current = start
      setDisplay(start)
      setRun((current) => current + 1)
    }, Math.max(0, loopDelayMs))
    return () => window.clearTimeout(timer)
  }, [loop, paused, reduceMotion, complete, loopDelayMs, start])

  return (
    <span
      data-slot="count-up"
      data-motion={numeric ? (reduceMotion ? "reduced" : "animated") : "static"}
      data-complete={complete || undefined}
      data-loop={loop || undefined}
      data-paused={paused || undefined}
      aria-label={numeric ? finalText : undefined}
      className={cn("inline-grid max-w-full tabular-nums [overflow-wrap:anywhere]", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {numeric ? (
        <>
          <span aria-hidden className="invisible [grid-area:1/1] select-none">
            {finalText}
          </span>
          <span aria-hidden className="[grid-area:1/1]">
            {prefix}
            {formatValue(shown, safeDecimals, separator)}
            {suffix}
          </span>
        </>
      ) : (
        <span className="[grid-area:1/1]">{value}</span>
      )}
    </span>
  )
}

export { CountUp }
export type { CountUpProps }
