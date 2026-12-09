import { useEffect, useRef, useState } from "react"

/* CountUp — eased tween (no springs); strings render as-is (durations, padded ids). */

interface CountUpProps {
  value: number | string
  duration?: number
  decimals?: number
  /** Continuously loop the count animation. */
  loop?: boolean
  /** Pause in milliseconds after reaching value before restarting. Default: 2200. */
  loopDelayMs?: number
}

function CountUp({
  value,
  duration = 1.4,
  decimals = 0,
  loop = false,
  loopDelayMs = 2200,
}: CountUpProps) {
  const [display, setDisplay] = useState(0)
  const frameRef = useRef(0)

  useEffect(() => {
    if (typeof value === "string") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value)
      return
    }
    let loopTimer = 0
    const startRun = () => {
      let start: number | null = null
      const tick = (now: number) => {
        if (start === null) start = now
        const progress = Math.min((now - start) / (duration * 1000), 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setDisplay(value * eased)
        if (progress < 1) {
          frameRef.current = requestAnimationFrame(tick)
        } else if (loop) {
          loopTimer = window.setTimeout(startRun, loopDelayMs)
        }
      }
      frameRef.current = requestAnimationFrame(tick)
    }
    startRun()
    return () => {
      cancelAnimationFrame(frameRef.current)
      window.clearTimeout(loopTimer)
    }
  }, [value, duration, loop, loopDelayMs])

  if (typeof value === "string") return <>{value}</>
  return <>{display.toFixed(decimals)}</>
}

export { CountUp }
