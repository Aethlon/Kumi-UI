import * as React from "react"

import { QueryResultCard } from "@kumi/ui/query-result-card"

import type { QueryResultRow } from "../query-result-card.types"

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
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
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
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const ROWS: QueryResultRow[] = [
  { id: "r1", label: "Enterprise", value: 1842000, confidence: 0.96, meta: "segment · ARR" },
  { id: "r2", label: "Growth", value: 1438000, confidence: 0.91, meta: "segment · ARR" },
  { id: "r3", label: "Starter", value: 612000, confidence: 0.74, meta: "segment · ARR" },
  { id: "r4", label: "Self-serve trial", value: 98400, confidence: 0.43, meta: "segment · ARR" },
]

type SortMode = "confidence" | "value"

export default function QueryResultCardDemo() {
  const [sort, setSort] = React.useState<SortMode>("confidence")
  const loop = useLivingLoop(() =>
    setSort((current) => (current === "confidence" ? "value" : "confidence")),
  )
  const rows = [...ROWS].sort((a, b) =>
    sort === "confidence" ? b.confidence - a.confidence : Number(b.value) - Number(a.value),
  )

  return (
    <div {...loop.loopProps} className="flex w-full max-w-lg flex-col gap-3">
      <QueryResultCard
        query="revenue by segment, last quarter"
        rows={rows}
        footerCaption="ran in 212ms"
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Sorted by {sort}
      </p>
    </div>
  )
}
