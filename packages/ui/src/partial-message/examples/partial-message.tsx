import * as React from "react"

import { Button } from "@kumi/ui/button"
import { PartialMessage } from "@kumi/ui/partial-message"

const CHUNKS = ["I found ", "three matching ", "files in the ", "workspace and ", "queued a diff."]

/* Living preview: land one more chunk on a calm beat, then restart the draft.
   It pauses on hover or focus, hands over permanently on the first interaction,
   and stays static under prefers-reduced-motion (the buttons still drive it). */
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

export function PartialMessageExample() {
  const [count, setCount] = React.useState(2)
  const text = CHUNKS.slice(0, count).join("")
  const progress = Math.round((count / CHUNKS.length) * 100)
  const complete = count >= CHUNKS.length
  const loop = useLivingLoop(() => {
    setCount((value) => (value >= CHUNKS.length ? 1 : value + 1))
  })

  return (
    <div {...loop} className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <PartialMessage
        text={text}
        progress={progress}
        label={complete ? "Stream stalled — showing what arrived" : "Still sending…"}
        showCursor={!complete}
      />
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          size="sm"
          variant="secondary"
          disabled={complete}
          onClick={() => setCount((value) => Math.min(CHUNKS.length, value + 1))}
        >
          Add chunk
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setCount(1)}>
          Reset draft
        </Button>
        <span className="font-dotmatrix text-xs tabular-nums text-muted-foreground">{progress}% received</span>
      </div>
    </div>
  )
}

export default PartialMessageExample
