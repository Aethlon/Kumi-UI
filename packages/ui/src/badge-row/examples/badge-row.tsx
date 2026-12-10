import * as React from "react"

import { BadgeRow, type BadgeRowItem } from "@kumi/ui/badge-row"
import { Button } from "@kumi/ui/button"

const POOL: BadgeRowItem[] = [
  { id: "stable", label: "stable", variant: "default" },
  { id: "core", label: "core", variant: "secondary" },
  { id: "telemetry", label: "telemetry", variant: "secondary" },
  { id: "a11y", label: "a11y", variant: "outline" },
  { id: "docs", label: "docs", variant: "outline" },
  { id: "beta", label: "beta", variant: "destructive" },
  { id: "motion", label: "motion", variant: "ghost" },
]

const STAGES = [
  { count: 4, max: 3 },
  { count: 5, max: 3 },
  { count: 6, max: 5 },
  { count: 4, max: 2 },
  { count: 7, max: 3 },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function BadgeRowExample() {
  const [count, setCount] = React.useState(4)
  const [max, setMax] = React.useState(3)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    const next = STAGES[stageRef.current]
    setCount(next.count)
    setMax(next.max)
  })
  const items = POOL.slice(0, count)
  const hidden = Math.max(0, items.length - max)

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Visible badges">
        {[2, 3, 5].map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={max === value ? "default" : "secondary"}
            aria-pressed={max === value}
            onClick={() => setMax(value)}
            className="min-h-11 flex-1 touch-manipulation active:scale-[0.98] sm:min-h-9 sm:flex-none"
          >
            Max {value}
          </Button>
        ))}
      </div>
      <BadgeRow items={items} max={max} />
      <div className="flex flex-wrap gap-1.5">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={count >= POOL.length}
          onClick={() => setCount((value) => Math.min(POOL.length, value + 1))}
          className="min-h-11 touch-manipulation active:scale-[0.98] sm:min-h-9"
        >
          Add tag
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          disabled={count <= 1}
          onClick={() => setCount((value) => Math.max(1, value - 1))}
          className="min-h-11 touch-manipulation active:scale-[0.98] sm:min-h-9"
        >
          Remove tag
        </Button>
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {items.length} tags - {hidden} folded
      </p>
    </div>
  )
}
