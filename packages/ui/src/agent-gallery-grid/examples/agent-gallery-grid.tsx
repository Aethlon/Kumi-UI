import * as React from "react"

import {
  AgentGalleryGrid,
  type AgentGalleryItem,
  type AgentGalleryStatus,
} from "@kumi/ui/agent-gallery-grid"

const AGENTS: AgentGalleryItem[] = [
  { id: "atlas", name: "Atlas", role: "Indexer", tagline: "Maps every source in the workspace before a run starts.", model: "ATLAS-2", meta: "RUN #A013F", status: "running" },
  { id: "beacon", name: "Beacon", role: "Reviewer", tagline: "Checks evidence and flags anything that cannot be cited.", model: "BEACON-1", meta: "QUEUE 03", status: "idle" },
  { id: "cygnus", name: "Cygnus", role: "Builder", tagline: "Turns approved plans into small, reviewable patches.", model: "CYG-3", meta: "RUN #A0141", status: "paused" },
  { id: "delta", name: "Delta", role: "Monitor", tagline: "Watches the relay grid and reports drift before it spreads.", model: "DELTA-1", meta: "SWEEP 14/14", status: "complete" },
]

const STATUS_CYCLE: AgentGalleryStatus[] = ["running", "busy", "paused", "complete", "idle"]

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

export default function AgentGalleryGridExample() {
  const { tick, reduced, holdProps } = useCalmLoop(AGENTS.length)
  const [opened, setOpened] = React.useState<string | null>(null)
  const liveIndex = reduced ? 0 : tick % AGENTS.length
  const agents = AGENTS.map((agent, index) =>
    index === liveIndex ? { ...agent, status: STATUS_CYCLE[tick % STATUS_CYCLE.length] } : agent,
  )

  return (
    <div className="flex w-full max-w-lg flex-col gap-3" {...holdProps}>
      <AgentGalleryGrid title="Gallery" agents={agents} onOpen={(agent) => setOpened(agent.name)} />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {opened ? `Opened / ${opened}` : "Select a card to open it"}
      </p>
    </div>
  )
}
