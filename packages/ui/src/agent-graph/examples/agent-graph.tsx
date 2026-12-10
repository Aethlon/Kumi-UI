import * as React from "react"

import { AgentGraph, type AgentGraphEdge, type AgentGraphNode } from "@kumi/ui/agent-graph"

const NODES: AgentGraphNode[] = [
  { id: "lead", label: "Orchestrator", kind: "agent", status: "running", calls: 12, cost: "$0.14", detail: "Coordinating patch & canary checks" },
  { id: "qa", label: "Verifier", kind: "agent", status: "attention", calls: 5, cost: "$0.06", detail: "Awaiting prod canary gate approval" },
  { id: "sec", label: "Auditor", kind: "agent", status: "done", calls: 3, cost: "$0.04", detail: "Cleared security static scan" },
  { id: "git", label: "git.diff", kind: "tool", status: "done", calls: 8, detail: "3 modified files indexed" },
  { id: "db", label: "sql.query", kind: "tool", status: "running", calls: 6, detail: "Streaming span latency histogram" },
  { id: "vitest", label: "vitest.run", kind: "tool", status: "attention", calls: 2, detail: "Suite passed · needs review sign-off" },
  { id: "op", label: "Operator", kind: "user", status: "attention", detail: "Human-in-the-loop approver" },
]

const EDGES: AgentGraphEdge[] = [
  { from: "lead", to: "qa" },
  { from: "lead", to: "sec" },
  { from: "lead", to: "git" },
  { from: "lead", to: "db" },
  { from: "qa", to: "vitest" },
  { from: "qa", to: "op" },
  { from: "sec", to: "git" },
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

export default function AgentGraphDemo() {
  const { tick, reduced, holdProps } = useCalmLoop(EDGES.length)
  const live = reduced ? 0 : tick % EDGES.length
  const edges = EDGES.map((edge, index) => ({ ...edge, active: index === live }))

  return (
    <div {...holdProps}>
      <AgentGraph title="Agent mesh" subtitle="Run #A013F topology" nodes={NODES} edges={edges} />
    </div>
  )
}
