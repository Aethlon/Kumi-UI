import * as React from "react"

import { ChangeSummary, type ChangeSummaryRow } from "@kumi/ui/change-summary"

const STAGES: ChangeSummaryRow[][] = [
  [
    { label: "Median latency", value: "214ms", delta: "-18%", direction: "down" },
    { label: "Pass rate", value: "98.4%", delta: "+2.1%", direction: "up" },
    { label: "Token budget", value: "42.1K", delta: "+6%", direction: "up" },
    { label: "Blocked rules", value: "0", delta: "0", direction: "flat" },
  ],
  [
    { label: "Median latency", value: "196ms", delta: "-8%", direction: "down" },
    { label: "Pass rate", value: "99.1%", delta: "+0.7%", direction: "up" },
    { label: "Token budget", value: "39.8K", delta: "-5%", direction: "down" },
    { label: "Blocked rules", value: "2", delta: "+2", direction: "up" },
  ],
  [
    { label: "Median latency", value: "214ms", delta: "0%", direction: "flat" },
    { label: "Pass rate", value: "98.4%", delta: "0%", direction: "flat" },
    { label: "Token budget", value: "42.1K", delta: "0%", direction: "flat" },
    { label: "Blocked rules", value: "0", delta: "0", direction: "flat" },
  ],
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

export default function ChangeSummaryDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  return (
    <div {...loop.loopProps} className="w-full max-w-md">
      <ChangeSummary rows={STAGES[stage]} />
    </div>
  )
}
