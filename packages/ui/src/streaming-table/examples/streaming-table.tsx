import * as React from "react"

import { Button } from "@kumi/ui/button"
import { StreamingTable } from "@kumi/ui/streaming-table"
import type { StreamingTableColumn } from "@kumi/ui/streaming-table"

const COLUMNS: StreamingTableColumn[] = [
  { key: "name", label: "Candidate" },
  { key: "status", label: "Status" },
  { key: "score", label: "Score", align: "right" },
]

const POOL: Record<string, React.ReactNode>[] = [
  { name: "Alpha", status: "Done", score: 12 },
  { name: "Beta", status: "Done", score: 9 },
  { name: "Gamma", status: "Running", score: 7 },
  { name: "Delta", status: "Running", score: 4 },
  { name: "Epsilon", status: "Queued", score: 0 },
]

/* Living preview: append a row on a calm beat, wrapping back to a short table.
   It pauses on hover or focus, hands over permanently on the first interaction,
   and stays static under prefers-reduced-motion (the button still drives it). */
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

export function StreamingTableExample() {
  const [count, setCount] = React.useState(2)
  const streaming = count < POOL.length
  const loop = useLivingLoop(() => {
    setCount((value) => (value >= POOL.length ? 2 : value + 1))
  })

  return (
    <div {...loop} className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3">
      <StreamingTable columns={COLUMNS} rows={POOL.slice(0, count)} streaming={streaming} caption="Candidates" />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant="secondary"
          disabled={!streaming}
          onClick={() => setCount((value) => Math.min(POOL.length, value + 1))}
        >
          Add a row
        </Button>
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {count} rows{streaming ? " · streaming" : " · complete"}
        </span>
      </div>
    </div>
  )
}

export default StreamingTableExample
