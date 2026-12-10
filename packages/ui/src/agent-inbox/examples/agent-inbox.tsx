import * as React from "react"

import { AgentInbox, type AgentInboxItem } from "@kumi/ui/agent-inbox"

const ITEMS: AgentInboxItem[] = [
  {
    id: "1",
    title: "Deploy RELAY-0420 to production",
    detail: "Atlas wants to shift 100% eu-west ingress traffic onto the bounded-backoff worker build.",
    time: "09:12",
    kind: "approval",
    agent: "Atlas",
    steps: ["Built release image #420", "Ran 42 canary checks (100% green)"],
    touches: ["infra/eu-west.tf", "relay/worker.ts"],
  },
  {
    id: "2",
    title: "Which region should Scout scan first?",
    detail: "Two clusters sit within p95 latency budget — eu-west (190 ms) and us-east (220 ms).",
    time: "09:04",
    kind: "question",
    agent: "Scout",
    steps: ["Collected active pod counts", "Estimated $0.08 index sweep"],
  },
  {
    id: "3",
    title: "Trace ingest failed on worker-7",
    detail: "Relay could not flush 312 spans after 3 exponential attempts — dead-letter buffer is at 85%.",
    time: "08:57",
    kind: "error",
    agent: "Relay",
    touches: ["otel/ingestor.ts"],
  },
  {
    id: "4",
    title: "Purge cold telemetry older than 90 days",
    detail: "Scout flagged 1.2 GB of cold span archives eligible for automated cleanup.",
    time: "08:41",
    kind: "approval",
    agent: "Planner",
  },
]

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

export default function AgentInboxDemo() {
  const { tick, reduced, holdProps } = useCalmLoop(ITEMS.length)
  const items = reduced ? ITEMS : ITEMS.slice(0, 1 + (tick % ITEMS.length))

  return (
    <div {...holdProps}>
      <AgentInbox title="Orchestrator inbox" subtitle={`${items.length} background tasks`} items={items} />
    </div>
  )
}
