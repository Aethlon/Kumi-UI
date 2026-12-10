import * as React from "react"

import { cn } from "@kumi/utils"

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

/* Deterministic variation: mixed loops keep the field from pulsing in unison,
   and two dot sizes plus three brand alphas give it depth without randomness. */
const DOT_SIZES = ["size-[2px]", "size-[3px]", "size-1"] as const
const DOT_TONES = ["bg-brand/50", "bg-brand/75", "bg-brand"] as const
const DOT_LOOPS = ["s02-breathe", "s02-twinkle"] as const

function Sparkles({ children, className, count = 40, density = 1 }: SparklesProps) {
  const total = Math.max(0, Math.min(240, Math.round(count * density)))
  const dots = Array.from({ length: total }, (_, index) => {
    const size = seededValue(index, 4)
    const tone = seededValue(index, 5)
    return {
      left: seededValue(index, 1) * 100,
      top: seededValue(index, 2) * 100,
      delay: seededValue(index, 3) * 1.8,
      size: DOT_SIZES[Math.floor(size * DOT_SIZES.length)],
      tone: DOT_TONES[Math.floor(tone * DOT_TONES.length)],
      loop: DOT_LOOPS[index % DOT_LOOPS.length],
    }
  })

  return (
    <div
      data-slot="sparkles"
      data-count={total}
      className={cn("relative overflow-hidden", className)}
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0">
        {dots.map((dot, index) => (
          <span
            key={index}
            className={cn("absolute rounded-full", dot.size, dot.tone, dot.loop)}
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
