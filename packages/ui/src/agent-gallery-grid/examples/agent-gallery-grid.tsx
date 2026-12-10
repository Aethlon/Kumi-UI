import * as React from "react"

import { AgentGalleryGrid, type AgentGalleryItem } from "@kumi/ui/agent-gallery-grid"

const AGENTS: AgentGalleryItem[] = [
  { id: "atlas", name: "Atlas", role: "Indexer", tagline: "Maps every source in the workspace before a run starts.", model: "ATLAS-2", meta: "RUN #A013F", status: "running" },
  { id: "beacon", name: "Beacon", role: "Reviewer", tagline: "Checks evidence and flags anything that cannot be cited.", model: "BEACON-1", meta: "QUEUE 03", status: "idle" },
  { id: "cygnus", name: "Cygnus", role: "Builder", tagline: "Turns approved plans into small, reviewable patches.", model: "CYG-3", meta: "RUN #A0141", status: "paused" },
  { id: "delta", name: "Delta", role: "Monitor", tagline: "Watches the relay grid and reports drift before it spreads.", model: "DELTA-1", meta: "SWEEP 14/14", status: "complete" },
]

export default function AgentGalleryGridExample() {
  const [opened, setOpened] = React.useState<string | null>(null)

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <AgentGalleryGrid title="Gallery" agents={AGENTS} onOpen={(agent) => setOpened(agent.name)} />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {opened ? `Opened / ${opened}` : "Select a card to open it"}
      </p>
    </div>
  )
}
