import * as React from "react"

import { AgentIssueStack, type AgentIssueItem } from "@kumi/ui/agent-issue-stack"

const ISSUES: AgentIssueItem[] = [
  {
    id: "iss-1",
    title: "Unbounded retry storm when Redis socket closes cleanly",
    kind: "bug",
    priority: "P0",
    agent: "Patcher",
    pr: "PR #418",
    usersAffected: 1420,
  },
  {
    id: "iss-2",
    title: "Missing CSRF double-submit guard on webhook replay endpoint",
    kind: "security",
    priority: "P1",
    agent: "Security",
    pr: "PR #419",
    usersAffected: 380,
  },
  {
    id: "iss-3",
    title: "N+1 span lookup inflates cold trace query latency by 640 ms",
    kind: "perf",
    priority: "P2",
    agent: "Researcher",
    pr: "PR #421",
    usersAffected: 95,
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

export default function AgentIssueStackDemo() {
  const { tick, reduced, holdProps } = useCalmLoop(ISSUES.length)
  const offset = reduced ? 0 : tick % ISSUES.length
  const issues = [...ISSUES.slice(offset), ...ISSUES.slice(0, offset)]

  return (
    <div {...holdProps}>
      <AgentIssueStack key={offset} issues={issues} />
    </div>
  )
}
