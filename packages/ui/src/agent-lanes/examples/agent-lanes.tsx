import * as React from "react"

import { AgentLanes, type AgentLane } from "@kumi/ui/agent-lanes"

const LANES: AgentLane[] = [
  {
    name: "Orchestrator",
    role: "Plans and delegates",
    events: [
      { start: 0, duration: 0.06, label: "Plan run", status: "done" },
      { start: 0.06, duration: 0.04, label: "Dispatch researcher", status: "done" },
      { start: 0.62, duration: 0.08, label: "Review coder output", status: "done" },
      { start: 0.82, duration: 0.18, label: "Await reviewer", status: "blocked" },
    ],
  },
  {
    name: "Researcher",
    role: "Repository analysis",
    events: [
      { start: 0.08, duration: 0.22, label: "Retrieve relay contracts", status: "done" },
      { start: 0.32, duration: 0.14, label: "Summarise findings", status: "done" },
    ],
  },
  {
    name: "Coder",
    role: "Implementation",
    events: [
      { start: 0.4, duration: 0.3, label: "Apply heartbeat patch", status: "done" },
      { start: 0.72, duration: 0.26, label: "Run test suite", status: "running" },
    ],
  },
  {
    name: "Reviewer",
    role: "Checks the diff",
    events: [{ start: 0.86, duration: 0.12, label: "Queue diff review", status: "pending" }],
  },
]

const EVENT_COUNT = LANES.reduce((sum, lane) => sum + lane.events.length, 0)

/* Calm autoplay: advance the primary state every 2.6s, pause on hover/focus,
   hand over permanently on interaction, and stay static under reduced motion. */
function useCalmLoop(steps: number, intervalMs = 2600) {
  const [tick, setTick] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [held, setHeld] = React.useState(false)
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
    if (held || paused || reduced || steps < 2) return
    const timer = window.setInterval(() => setTick((value) => (value + 1) % steps), intervalMs)
    return () => window.clearInterval(timer)
  }, [held, paused, reduced, steps, intervalMs])

  return {
    tick,
    reduced,
    holdProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDownCapture: () => setHeld(true),
      onKeyDownCapture: () => setHeld(true),
    },
  }
}

export default function AgentLanesDemo() {
  const { tick, reduced, holdProps } = useCalmLoop(EVENT_COUNT)
  const live = reduced ? -1 : tick % EVENT_COUNT
  let cursor = 0
  const agents = LANES.map((lane) => ({
    ...lane,
    events: lane.events.map((event) => {
      const isLive = cursor === live
      cursor += 1
      return {
        ...event,
        status: isLive ? ("running" as const) : event.status === "running" ? ("done" as const) : event.status,
      }
    }),
  }))

  return (
    <div {...holdProps}>
      <AgentLanes
        title="Run #A013F — live lanes"
        ruler={["0s", "30s", "1m", "1m 30s", "2m", "2m 30s", "now"]}
        agents={agents}
      />
    </div>
  )
}
