import * as React from "react"

import { LineChart } from "@kumi/ui/line-chart"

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

const MONTHS = [
  { label: "Jan", value: 12 },
  { label: "Feb", value: 19 },
  { label: "Mar", value: 15 },
  { label: "Apr", value: 26 },
  { label: "May", value: 22 },
  { label: "Jun", value: 31 },
]

const WEEKS = [
  { label: "W1", value: 44 },
  { label: "W2", value: 38 },
  { label: "W3", value: 51 },
  { label: "W4", value: 47 },
]

export default function LineChartDemo() {
  const [view, setView] = React.useState<"months" | "weeks">("months")
  const loop = useLivingLoop(() => setView((current) => (current === "months" ? "weeks" : "months")))
  const data = view === "months" ? MONTHS : WEEKS

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <LineChart data={data} title="Agent runs" />
    </div>
  )
}
