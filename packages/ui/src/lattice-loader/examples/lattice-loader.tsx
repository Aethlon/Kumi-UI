import * as React from "react"

import {
  LatticeLoader,
  type LatticeGridSize,
  type LatticePattern,
  type LatticeShape,
  type LatticeSpeed,
  type LatticeTone,
} from "@kumi/ui/lattice-loader"
import { useDemoValues } from "@kumi/ui/playground"

type LatticeValues = {
  pattern: LatticePattern
  tone: LatticeTone
  shape: LatticeShape
  speed: LatticeSpeed
}

const AUTO_PATTERNS: LatticePattern[] = ["diagonal", "wave", "spiral", "ripple"]
const DEFAULT_PATTERN: LatticePattern = "diagonal"

export default function LatticeLoaderDemo() {
  const v = useDemoValues<LatticeValues>("lattice-loader")
  const [autoIndex, setAutoIndex] = React.useState(0)
  const [frozenPattern, setFrozenPattern] = React.useState<LatticePattern | null>(null)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  /* Living preview: a calm autoplay of the primary state change. It pauses on
     hover/focus, hands over permanently on the first user interaction, and
     stays static under prefers-reduced-motion. */
  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(
      () => setAutoIndex((index) => index + 1),
      2800,
    )
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion])

  const autoPattern = AUTO_PATTERNS[autoIndex % AUTO_PATTERNS.length]
  const pattern =
    v.pattern !== DEFAULT_PATTERN
      ? v.pattern
      : handedOver
        ? (frozenPattern ?? autoPattern)
        : autoPattern

  const handOver = () => {
    setFrozenPattern(autoPattern)
    setHandedOver(true)
  }

  return (
    <div
      className="flex w-full max-w-2xl flex-col gap-5"
      data-autoplay={
        handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on"
      }
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={handOver}
      onKeyDown={handOver}
    >
      {/* Live comparison across 3x3, 4x4, 5x5 */}
      <div className="grid gap-3 sm:grid-cols-3">
        {([3, 4, 5] as LatticeGridSize[]).map((g) => (
          <div
            key={g}
            className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border/30 bg-card/85 py-7"
          >
            <LatticeLoader
              grid={g}
              pattern={pattern}
              tone={v.tone}
              shape={v.shape}
              speed={v.speed}
              size="lg"
            />
            <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
              {g}×{g} · {pattern}
            </span>
          </div>
        ))}
      </div>

      {/* Inline status strip preview */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/30 bg-card/70 px-4 py-3">
        <LatticeLoader
          grid={4}
          pattern={pattern}
          tone={v.tone}
          shape={v.shape}
          speed={v.speed}
          size="sm"
          label="Synthesizing execution graph"
          detail="WAVE 3/4 · 16 CELLS"
        />
        <span className="font-dotmatrix text-[0.62rem] text-muted-foreground uppercase">
          {v.tone} · {v.speed}
        </span>
      </div>
    </div>
  )
}
