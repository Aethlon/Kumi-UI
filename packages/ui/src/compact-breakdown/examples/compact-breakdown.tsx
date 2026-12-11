import * as React from "react"

import { CompactBreakdown, type BreakdownPeriod } from "@kumi/ui/compact-breakdown"

const PERIODS: BreakdownPeriod[] = [
  {
    id: "7d",
    label: "7D",
    total: "$142.80",
    items: [
      { name: "Orchestration", value: 68, formatted: "$68.00" },
      { name: "Verification", value: 49, formatted: "$49.00" },
      { name: "Search tools", value: 25.8, formatted: "$25.80" },
    ],
  },
  {
    id: "30d",
    label: "30D",
    total: "$590.40",
    items: [
      { name: "Verification", value: 280, formatted: "$280.00" },
      { name: "Orchestration", value: 210, formatted: "$210.00" },
      { name: "Search tools", value: 100.4, formatted: "$100.40" },
    ],
  },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. The period itself is internal
   to CompactBreakdown, so the loop reorders the periods (desired period
   first) and remounts by key; once the user clicks a period button the loop
   hands over and their choice stands. */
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

export default function CompactBreakdownDemo() {
  const [flipped, setFlipped] = React.useState(false)
  const loop = useLivingLoop(() => setFlipped((current) => !current))
  const periods = flipped ? [PERIODS[1], PERIODS[0]] : PERIODS

  return (
    <div {...loop.loopProps}>
      <CompactBreakdown key={flipped ? "30d-first" : "7d-first"} periods={periods} />
    </div>
  )
}
