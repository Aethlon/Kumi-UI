import * as React from "react"

import { cn } from "@/lib/utils"

function seededValue(index: number, salt: number) {
  const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453123
  return value - Math.floor(value)
}

interface SparklesProps {
  children?: React.ReactNode
  className?: string
  count?: number
  /** Multiplier on `count` (2 renders twice as many dots, capped at 240). */
  density?: number
}

function Sparkles({ children, className, count = 40, density = 1 }: SparklesProps) {
  const total = Math.max(0, Math.min(240, Math.round(count * density)))
  const dots = Array.from({ length: total }, (_, index) => ({
    left: seededValue(index, 1) * 100,
    top: seededValue(index, 2) * 100,
    delay: seededValue(index, 3) * 1.8,
  }))

  return (
    <div data-slot="sparkles" className={cn("relative overflow-hidden", className)}>
      <span aria-hidden className="pointer-events-none absolute inset-0">
        {dots.map((dot, index) => (
          <span
            key={index}
            className="s02-breathe absolute size-[3px] rounded-full bg-brand"
            style={{
              left: `${dot.left.toFixed(2)}%`,
              top: `${dot.top.toFixed(2)}%`,
              animationDelay: `${(-dot.delay).toFixed(2)}s`,
            }}
          />
        ))}
      </span>
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  )
}

export { Sparkles }
export type { SparklesProps }
