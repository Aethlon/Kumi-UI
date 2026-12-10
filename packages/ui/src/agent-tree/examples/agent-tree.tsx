import * as React from "react"

import { AgentTree } from "@kumi/ui/agent-tree"
import type { AgentNode } from "@kumi/ui/agent-tree"

const STATUSES = ["running", "complete", "paused"] as const
const INTERVAL = 2600

/* Living example: a calm, deterministic loop of the tree's primary state
   change. Hover/focus pauses it, any interaction hands over for good, and
   prefers-reduced-motion renders one static representative frame. */
function useLivingCycle(length: number, interval = INTERVAL) {
  const [phase, setPhase] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [held, setHeld] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || held || reduced) return undefined
    const id = window.setInterval(() => setPhase((value) => (value + 1) % length), interval)
    return () => window.clearInterval(id)
  }, [paused, held, reduced, length, interval])

  const rootProps: React.HTMLAttributes<HTMLDivElement> & Record<`data-${string}`, string | number> = {
    "data-living-example": "",
    "data-phase": phase,
    "data-loop": held ? "held" : reduced ? "reduced" : paused ? "paused" : "playing",
    onPointerEnter: () => setPaused(true),
    onPointerLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: (event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDown: () => setHeld(true),
    onKeyDown: (event) => {
      if (["Enter", " ", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) {
        setHeld(true)
      }
    },
  }

  return { phase, reduced, held, rootProps }
}

export default function AgentTreeDemo() {
  const { phase, rootProps } = useLivingCycle(STATUSES.length)
  const status = STATUSES[phase % STATUSES.length]

  const nodes: AgentNode[] = [
    {
      id: "orchestrator",
      name: "Orchestrator",
      role: "Plans and delegates the run",
      status,
      cost: status === "running" ? "$0.18" : status === "complete" ? "$0.24" : "$0.11",
      children: [
        {
          id: "explorer",
          name: "Explorer",
          role: "Repository analysis",
          status: "complete",
          cost: "$0.07",
          children: [
            { id: "search", name: "Search", role: "Finds affected files", status: "complete", cost: "$0.02" },
            { id: "reader", name: "Reader", role: "Summarises contracts", status: "complete", cost: "$0.03" },
          ],
        },
        {
          id: "builder",
          name: "Builder",
          role: "Implementation",
          status: status === "paused" ? "paused" : "running",
          cost: "$0.31",
          children: [
            { id: "editor", name: "Editor", role: "Writes the patch", status: "running", cost: "$0.12" },
          ],
        },
        { id: "reviewer", name: "Reviewer", role: "Checks the diff", status: "idle", cost: "$0.00" },
      ],
    },
  ]

  return (
    <div className="w-full" {...rootProps}>
      <AgentTree nodes={nodes} />
    </div>
  )
}
