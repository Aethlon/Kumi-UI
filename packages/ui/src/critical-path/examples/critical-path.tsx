import * as React from "react"

import { CriticalPath } from "@kumi/ui/critical-path"
import type { CriticalPathLane } from "@kumi/ui/critical-path"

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

const STAGES: { duration: string; ruler: string[]; lanes: CriticalPathLane[] }[] = [
  {
    duration: "42s",
    ruler: ["0s", "11s", "21s", "32s", "42s"],
    lanes: [
      { agent: "Planner", spans: [{ label: "Plan run", start: 0, duration: 0.3, critical: true }] },
      { agent: "Researcher", spans: [{ label: "Retrieve contracts", start: 0.3, duration: 0.4, critical: true }] },
      { agent: "Coder", spans: [] },
      { agent: "Reviewer", spans: [] },
    ],
  },
  {
    duration: "1m 03s",
    ruler: ["0s", "16s", "32s", "48s", "1m 03s"],
    lanes: [
      { agent: "Planner", spans: [{ label: "Plan run", start: 0, duration: 0.22, critical: true }] },
      {
        agent: "Researcher",
        spans: [
          { label: "Retrieve contracts", start: 0.22, duration: 0.3, critical: true },
          { label: "Summarise", start: 0.3, duration: 0.22 },
        ],
      },
      { agent: "Coder", spans: [{ label: "Heartbeat patch", start: 0.52, duration: 0.32, critical: true }] },
      { agent: "Reviewer", spans: [] },
    ],
  },
  {
    duration: "1m 24s",
    ruler: ["0s", "21s", "42s", "1m 03s", "1m 24s"],
    lanes: [
      { agent: "Planner", spans: [{ label: "Plan run", start: 0, duration: 0.14, critical: true }, { label: "Re-plan on block", start: 0.58, duration: 0.08 }] },
      {
        agent: "Researcher",
        spans: [
          { label: "Retrieve contracts", start: 0.14, duration: 0.24, critical: true },
          { label: "Summarise", start: 0.2, duration: 0.16 },
        ],
      },
      {
        agent: "Coder",
        spans: [
          { label: "Heartbeat patch", start: 0.38, duration: 0.28, critical: true },
          { label: "Lint pass", start: 0.42, duration: 0.12 },
        ],
      },
      {
        agent: "Reviewer",
        spans: [
          { label: "Run test suite", start: 0.66, duration: 0.2, critical: true },
          { label: "Queue diff review", start: 0.86, duration: 0.14, critical: true },
        ],
      },
    ],
  },
]

export default function CriticalPathDemo() {
  const [index, setIndex] = React.useState(2)
  const indexRef = React.useRef(2)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % STAGES.length
    setIndex(indexRef.current)
  })

  const stage = STAGES[index]

  return (
    <div {...loop.loopProps}>
      <CriticalPath title="Run #A013F — critical path" duration={stage.duration} ruler={stage.ruler} lanes={stage.lanes} />
    </div>
  )
}
