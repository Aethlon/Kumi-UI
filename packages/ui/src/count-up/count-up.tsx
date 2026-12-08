import { useEffect, useRef, useState } from "react"

/* CountUp — eased tween (no springs); strings render as-is (durations, padded ids). */

interface CountUpProps {
  value: number | string
  duration?: number
  decimals?: number
}

function CountUp({ value, duration = 1.4, decimals = 0 }: CountUpProps) {
  const [display, setDisplay] = useState(0)
  const frameRef = useRef(0)

  useEffect(() => {
    if (typeof value === "string") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value)
      return
    }
    let start: number | null = null
    const tick = (now: number) => {
      if (start === null) start = now
      const progress = Math.min((now - start) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(value * eased)
      if (progress < 1) frameRef.current = requestAnimationFrame(tick)
    }
    frameRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameRef.current)
  }, [value, duration])

  if (typeof value === "string") return <>{value}</>
  return <>{display.toFixed(decimals)}</>
}

export { CountUp }
