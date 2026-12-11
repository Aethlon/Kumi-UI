import * as React from "react"

import { Button } from "@kumi/ui/button"
import { StreamingCursor } from "@kumi/ui/streaming-cursor"
import type { StreamingCursorShape } from "@kumi/ui/streaming-cursor"

const SHAPES: { id: StreamingCursorShape; label: string }[] = [
  { id: "bar", label: "Bar" },
  { id: "block", label: "Block" },
  { id: "underline", label: "Underline" },
  { id: "dot", label: "Dot" },
]

/* Living preview: cycle the caret shape on a calm beat. It pauses on hover or
   focus, hands over permanently on the first interaction, and stays static
   under prefers-reduced-motion (the buttons still drive it by hand). */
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
    onClick: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export function StreamingCursorExample() {
  const [shapeIndex, setShapeIndex] = React.useState(0)
  const [active, setActive] = React.useState(true)
  const shape = SHAPES[shapeIndex % SHAPES.length]?.id ?? "bar"
  const loop = useLivingLoop(() => setShapeIndex((current) => (current + 1) % SHAPES.length))

  return (
    <div {...loop} className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <div className="min-h-[4.75rem] rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-surface)]">
        <p className="text-sm font-normal text-foreground">
          Drafting the reply
          <StreamingCursor cursor={shape} active={active} className="ml-1" />
        </p>
        <p className="mt-2 text-sm font-normal text-muted-foreground">
          Tokens land one at a time
          <StreamingCursor cursor="block" tone="muted" size="sm" active={active} className="ml-1" />
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Cursor shape">
        {SHAPES.map((entry, index) => (
          <Button
            key={entry.id}
            size="sm"
            variant={shape === entry.id ? "secondary" : "ghost"}
            aria-pressed={shape === entry.id}
            onClick={() => setShapeIndex(index)}
          >
            {entry.label}
          </Button>
        ))}
        <Button
          size="sm"
          variant="ghost"
          aria-pressed={active}
          onClick={() => setActive((value) => !value)}
        >
          {active ? "Pause caret" : "Animate caret"}
        </Button>
      </div>
    </div>
  )
}

export default StreamingCursorExample
