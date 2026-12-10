import * as React from "react"

import { Button } from "@kumi/ui/button"
import { AgentCardGrid, type AgentCardGridItem } from "@kumi/ui/agent-card-grid"

const AGENTS: AgentCardGridItem[] = [
  { id: "atlas", name: "Atlas", role: "Indexer", model: "ATLAS-2", task: "Indexing workspace sources", meta: "RUN #A013F", progress: 72, status: "running" },
  { id: "beacon", name: "Beacon", role: "Reviewer", model: "BEACON-1", task: "Waiting for the next run to review", meta: "QUEUE 03", status: "idle" },
  { id: "cygnus", name: "Cygnus", role: "Builder", model: "CYG-3", task: "Implementing the settings consolidation", meta: "RUN #A0141", progress: 38, status: "paused" },
  { id: "delta", name: "Delta", role: "Monitor", model: "DELTA-1", task: "Sweep complete — 14 checks passed", meta: "SWEEP 14/14", progress: 100, status: "complete" },
]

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

export default function AgentCardGridExample() {
  const [openedId, setOpenedId] = React.useState("atlas")
  const [boosted, setBoosted] = React.useState(false)
  const loop = useLivingLoop(() => setBoosted((current) => !current))

  const agents = boosted
    ? AGENTS.map((agent) => (agent.id === "atlas" ? { ...agent, progress: 90, task: "Indexing workspace sources — final pass" } : agent))
    : AGENTS

  return (
    <div {...loop} className="flex w-full max-w-lg flex-col gap-3">
      <AgentCardGrid title="Runs" agents={agents} selectedId={openedId} onOpen={(agent) => setOpenedId(agent.id)} />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant={boosted ? "default" : "secondary"}
          aria-pressed={boosted}
          className="min-h-9 sm:min-h-7"
          onClick={() => setBoosted((current) => !current)}
        >
          Advance Atlas
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
          Open / {openedId}
        </span>
      </div>
    </div>
  )
}
