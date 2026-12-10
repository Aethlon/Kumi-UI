import * as React from "react"

import { MasonryGrid } from "@kumi/ui/masonry-grid"
import { Button } from "@kumi/ui/button"

const heights = [3, 6, 4, 8, 5, 7, 4, 6]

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

export default function MasonryGridExample() {
  const [columns, setColumns] = React.useState<"2" | "3" | "4">("3")
  const [count, setCount] = React.useState(5)
  const loop = useLivingLoop(() =>
    setCount((value) => (value >= heights.length ? 1 : value + 1)),
  )

  return (
    <div {...loop} className="grid w-full gap-3 p-1">
      <div className="flex flex-wrap items-center gap-2">
        {(["2", "3", "4"] as const).map((value) => (
          <Button
            key={value}
            size="sm"
            variant={columns === value ? "default" : "outline"}
            aria-pressed={columns === value}
            onClick={() => setColumns(value)}
            className="min-h-11 sm:min-h-7"
          >
            {value} columns
          </Button>
        ))}
        <Button
          size="sm"
          variant="ghost"
          onClick={() => setCount((value) => Math.min(heights.length, value + 1))}
          disabled={count >= heights.length}
          className="min-h-11 sm:min-h-7"
        >
          Add card
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => setCount((value) => Math.max(1, value - 1))}
          disabled={count <= 1}
          className="min-h-11 sm:min-h-7"
        >
          Remove card
        </Button>
      </div>
      <MasonryGrid columns={columns} gap="md">
        {heights.slice(0, count).map((lines, index) => (
          <div
            key={index}
            className="rounded-lg border border-border/35 bg-card p-3 transition-[background-color,border-color] duration-150 ease-[var(--ease-snappy)] hover:border-border/60 hover:bg-accent/50 motion-reduce:transition-none"
          >
            <p className="text-sm font-normal text-foreground">Card {index + 1}</p>
            <p className="mt-1 text-sm font-normal text-muted-foreground">
              {"Variable-height masonry content. ".repeat(lines)}
            </p>
            <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">H-{lines * 12}PX</p>
          </div>
        ))}
      </MasonryGrid>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        {count} CARDS / {columns} COLUMNS
      </p>
    </div>
  )
}
