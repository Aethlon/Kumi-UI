import * as React from "react"

import { SearchField } from "@kumi/ui/search-field"

const QUERIES = ["", "docs", "agents", "tokens"] as const

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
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
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function SearchFieldDemo() {
  const [query, setQuery] = React.useState<string>(QUERIES[1])
  const [submitted, setSubmitted] = React.useState("—")
  const stageRef = React.useRef(1)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % QUERIES.length
    setQuery(QUERIES[stageRef.current])
  })

  return (
    <div {...loop} className="grid w-full max-w-sm gap-4">
      <SearchField
        label="Search docs"
        shortcut="Ctrl K"
        hint="Enter searches, Escape clears."
        value={query}
        onValueChange={setQuery}
        onSearch={setSubmitted}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        QUERY {query || "EMPTY"} · LAST SEARCH {submitted}
      </p>
    </div>
  )
}
