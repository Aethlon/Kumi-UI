import * as React from "react"

import { AgentFleetItem, type AgentFleetItemData } from "@kumi/ui/agent-fleet-item"

const FLEET: AgentFleetItemData[] = [
  { name: "Researcher", role: "gpu-07", status: "running", host: "gpu-07", version: "v1.4.2", uptime: "06:12:44", load: 72 },
  { name: "Scribe", role: "Drafting", status: "paused", host: "cpu-12", version: "v1.4.2", uptime: "02:03:10", load: 8 },
  { name: "Scout", role: "Monitoring", status: "waiting", host: "cpu-04", version: "v1.3.9", uptime: "11:48:02", load: 91 },
]

export default function AgentFleetItemDemo() {
  const [selected, setSelected] = React.useState("Researcher")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ul className="grid gap-1" aria-label="Agent fleet">
        {FLEET.map((agent) => (
          <AgentFleetItem
            key={agent.name}
            agent={agent}
            selected={selected === agent.name}
            onSelect={(next) => setSelected(next.name)}
          />
        ))}
      </ul>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {selected.toUpperCase()}
      </p>
    </div>
  )
}
