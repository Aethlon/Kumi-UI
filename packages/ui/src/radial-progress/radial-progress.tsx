import { useEffect, useState } from "react"

import { cn } from "@kumi/utils"

/* RadialProgress — CSS dashoffset tween animates the ring; accent uses brand. */

interface RadialProgressProps {
  value: number
  size?: number
  strokeWidth?: number
  label?: string
  accent?: boolean
}

function RadialProgress({
  value,
  size = 104,
  strokeWidth = 6,
  label,
  accent = false,
}: RadialProgressProps) {
  const clamped = Math.min(Math.max(value, 0), 100)
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - clamped / 100)
  // Frame flip after first paint starts the CSS tween (no rAF loop).
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [])
  const displayedOffset = mounted ? offset : circumference

  return (
    <div
      data-slot="radial-progress"
      data-value={clamped}
      data-accent={accent || undefined}
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? "Radial progress"}
      aria-valuetext={`${Math.round(clamped)} percent`}
      className="flex min-w-0 flex-col items-start gap-3"
    >
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-muted"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={displayedOffset}
            className={cn(
              "transition-[stroke-dashoffset] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
              accent ? "text-brand" : "text-foreground",
            )}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={cn(
              "font-dotmatrix text-lg tabular-nums transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              accent ? "text-brand" : "text-foreground",
            )}
          >
            {Math.round(clamped)}
          </span>
        </div>
      </div>
      {label ? <p className="text-micro text-muted-foreground">{label}</p> : null}
    </div>
  )
}

export { RadialProgress }
