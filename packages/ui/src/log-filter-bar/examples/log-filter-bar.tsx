import * as React from "react"

import { LogFilterBar, type LogFilterBarLevel } from "@kumi/ui/log-filter-bar"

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

const COUNTS: Partial<Record<LogFilterBarLevel, number>> = {
  debug: 42,
  info: 128,
  success: 17,
  warn: 5,
  error: 2,
}

const SUBSETS: LogFilterBarLevel[][] = [
  ["debug", "info", "warn"],
  ["info", "success"],
  ["warn", "error"],
  ["debug", "info", "success", "warn", "error"],
  ["info", "success", "warn", "error"],
]

export default function LogFilterBarExample() {
  const [selected, setSelected] = React.useState<LogFilterBarLevel[]>(["info", "success", "warn", "error"])
  const [query, setQuery] = React.useState("")
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stepRef.current = (stepRef.current + 1) % SUBSETS.length
    setSelected(SUBSETS[stepRef.current] ?? SUBSETS[0])
  })

  return (
    <div {...loop} className="flex w-full max-w-xl flex-col gap-3">
      <LogFilterBar
        selectedLevels={selected}
        onSelectedLevelsChange={setSelected}
        counts={COUNTS}
        query={query}
        onQueryChange={setQuery}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Showing: {selected.length > 0 ? selected.join(", ") : "nothing"}
        {query ? " · matching '" + query + "'" : ""}
      </p>
    </div>
  )
}
