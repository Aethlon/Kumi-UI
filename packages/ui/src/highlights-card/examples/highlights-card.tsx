import * as React from "react"

import { HighlightsCard } from "@kumi/ui/highlights-card"

import type { HighlightStat } from "../highlights-card.types"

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

const WEEKS: Record<string, HighlightStat[]> = {
  current: [
    { id: "conv", label: "Conversion", value: 4.8, unit: "%", delta: "+0.6%", deltaDirection: "up", spark: [3.9, 4.1, 4.0, 4.4, 4.6, 4.8] },
    { id: "arr", label: "New ARR", value: 128400, unit: "USD", delta: "+12%", deltaDirection: "up", spark: [90, 98, 104, 112, 121, 128] },
    { id: "lat", label: "p95 latency", value: 212, unit: "ms", delta: "-18%", deltaDirection: "down", spark: [260, 248, 236, 228, 218, 212] },
  ],
  previous: [
    { id: "conv", label: "Conversion", value: 4.2, unit: "%", delta: "-0.3%", deltaDirection: "down", spark: [4.6, 4.5, 4.4, 4.3, 4.2, 4.2] },
    { id: "arr", label: "New ARR", value: 114500, unit: "USD", delta: "+4%", deltaDirection: "up", spark: [104, 106, 109, 110, 112, 114] },
    { id: "lat", label: "p95 latency", value: 258, unit: "ms", delta: "+6%", deltaDirection: "up", spark: [240, 244, 250, 252, 255, 258] },
  ],
}

export default function HighlightsCardDemo() {
  const [week, setWeek] = React.useState<keyof typeof WEEKS>("current")
  const loop = useLivingLoop(() => setWeek((value) => (value === "current" ? "previous" : "current")))

  return (
    <div {...loop.loopProps} className="flex w-full max-w-lg flex-col gap-3">
      <HighlightsCard
        heading="Highlights"
        description={week === "current" ? "Week 42 · current" : "Week 41 · previous"}
        stats={WEEKS[week] ?? WEEKS.current}
      />
    </div>
  )
}
