import * as React from "react"

import { Badge } from "@kumi/ui/badge"
import { LayoutGrid, LayoutGridItem } from "@kumi/ui/layout-grid"

type Pattern = "three" | "four" | "twelve"

const PATTERNS: Pattern[] = ["three", "four", "twelve"]
const CELLS = ["Alpha", "Bravo", "Charlie", "Delta", "Echo", "Foxtrot"]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function LayoutGridDemo() {
  const [patternIndex, setPatternIndex] = React.useState(0)
  const [activeCell, setActiveCell] = React.useState("Alpha")
  const loop = useLivingLoop(() =>
    setPatternIndex((index) => (index + 1) % PATTERNS.length),
  )
  const pattern = PATTERNS[patternIndex]

  return (
    <div className="flex w-full min-w-0 flex-col gap-3" {...loop}>
      <LayoutGrid variant={pattern}>
        {CELLS.map((cell, index) => (
          <LayoutGridItem
            key={cell}
            active={activeCell === cell}
            span={pattern === "twelve" ? (index === 0 ? "8" : "4") : undefined}
            className="p-0"
          >
            <button
              type="button"
              aria-pressed={activeCell === cell}
              onClick={() => setActiveCell(cell)}
              className="flex w-full flex-col gap-1 rounded-lg p-3 text-left outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent/40 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] motion-reduce:transition-none"
            >
              <span className="flex items-center justify-between gap-2">
                <span className="truncate">{cell}</span>
                <Badge variant="outline" className="font-dotmatrix">
                  A0{index + 1}
                </Badge>
              </span>
              <span className="text-sm font-normal text-muted-foreground">
                Panel cell in the {pattern} pattern.
              </span>
            </button>
          </LayoutGridItem>
        ))}
      </LayoutGrid>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Pattern {pattern} / Active {activeCell}
      </p>
    </div>
  )
}
