import * as React from "react"

import { AgentBranches, type AgentBranchLane } from "@kumi/ui/agent-branches"

function buildLanes(running: "researcher" | "patcher"): AgentBranchLane[] {
  return [
    {
      id: "lead",
      agent: "Orchestrator",
      nodes: [
        { id: "n1", label: "Plan DAG", status: "done", duration: "1.2s", detail: "Partitioned checkout audit into parallel lanes", contextKept: "Full seed" },
        { id: "n2", label: "Fork 2×", status: "done", duration: "0.4s", detail: "Spawned Researcher and Patcher worktrees" },
        { id: "n3", label: "2/2 join", status: "waiting", detail: "Lead holds merge gate until unit specs settle" },
        { id: "n4", label: "Publish", status: "waiting", detail: "Ready to tag build #420" },
      ],
    },
    {
      id: "res",
      agent: "Researcher",
      forkAfter: 1,
      rejoinsAt: 3,
      nodes: [
        { id: "r1", label: "Scan spans", status: "done", duration: "3.1s", detail: "Analyzed 312 trace events across eu-west", contextKept: "Trimmed logs" },
        {
          id: "r2",
          label: "Root cause",
          status: running === "researcher" ? "running" : "done",
          duration: "1.9s",
          detail:
            running === "researcher"
              ? "Confirming unbounded backoff retry storm"
              : "Confirmed unbounded backoff retry storm",
        },
      ],
    },
    {
      id: "pat",
      agent: "Patcher",
      forkAfter: 1,
      rejoinsAt: 3,
      nodes: [
        {
          id: "p1",
          label: "Edit retry",
          status: running === "patcher" ? "running" : "done",
          duration: "2.4s",
          detail: "Added 5s cap + jitter in retry.ts",
          contextKept: "Full diff",
        },
        {
          id: "p2",
          label: "Vitest 42",
          status: running === "patcher" ? "running" : "done",
          duration: "4.8s",
          detail:
            running === "patcher"
              ? "Running unit verification suite (38 / 42 green)"
              : "Unit verification suite green (42 / 42)",
        },
      ],
    },
  ]
}

const LANE_SETS = [buildLanes("patcher"), buildLanes("researcher")]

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

export default function AgentBranchesDemo() {
  const [setIndex, setSetIndex] = React.useState(0)
  const loop = useLivingLoop(() => setSetIndex((current) => (current + 1) % LANE_SETS.length))

  return (
    <div {...loop}>
      <AgentBranches
        title="Execution branches"
        subtitle="Run #A013F · fork & join"
        lanes={LANE_SETS[setIndex]}
      />
    </div>
  )
}
