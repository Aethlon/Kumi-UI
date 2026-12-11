import * as React from "react"

import { cn } from "@kumi/utils"

import {
  progressRingIndicatorVariants,
  progressRingVariants,
  type ProgressRingIndicatorVariantProps,
  type ProgressRingVariantProps,
} from "./progress-ring.variants"
import type { ProgressRingProps } from "./progress-ring.types"

function ProgressRing({
  value,
  min = 0,
  max = 100,
  label = "Progress",
  strokeWidth = 8,
  showValue = true,
  className,
  size,
  tone,
  ...props
}: ProgressRingProps & ProgressRingVariantProps & ProgressRingIndicatorVariantProps) {
  const range = max - min
  const clamped = Math.min(max, Math.max(min, value))
  const percent = range > 0 ? ((clamped - min) / range) * 100 : 0

  /* Mount reveal: the arc draws from zero once (eased stroke-dashoffset
     tween in the indicator variant), then tracks value changes. */
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    if (typeof window.requestAnimationFrame !== "function") {
      setMounted(true)
      return undefined
    }
    const frame = window.requestAnimationFrame(() => setMounted(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const viewBox = 100
  const radius = (viewBox - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = mounted ? circumference * (1 - percent / 100) : circumference

  return (
    <div
      data-slot="progress-ring"
      role="meter"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-label={label}
      aria-valuetext={`${Math.round(percent)}%`}
      className={cn(progressRingVariants({ size }), className)}
      {...props}
    >
      <div className="relative w-full">
        <svg viewBox={`0 0 ${viewBox} ${viewBox}`} className="w-full -rotate-90" aria-hidden>
          <circle
            cx={viewBox / 2}
            cy={viewBox / 2}
            r={radius}
            fill="none"
            stroke="var(--muted)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={viewBox / 2}
            cy={viewBox / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={cn(progressRingIndicatorVariants({ tone }))}
          />
        </svg>
        {showValue ? (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="font-dotmatrix text-xl text-foreground tabular-nums">
              {Math.round(percent)}%
            </span>
          </div>
        ) : null}
      </div>
      <p className="text-center text-micro text-muted-foreground">{label}</p>
    </div>
  )
}

export { ProgressRing }
