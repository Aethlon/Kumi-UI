import * as React from "react"

import { AgentRosterItem, type AgentRosterItemData } from "@kumi/ui/agent-roster-item"

const AGENTS: AgentRosterItemData[] = [
  { name: "Researcher", role: "Web research", task: "SCAN / 24 SOURCES", status: "running", model: "spark-4" },
  { name: "Scribe", role: "Drafting", task: "DRAFT / SECTION 3", status: "paused", model: "terra-2" },
  { name: "Scout", role: "Monitoring", task: "WATCH / ISSUE #482", status: "waiting", model: "auto" },
]

export default function AgentRosterItemDemo() {
  const [selected, setSelected] = React.useState("Researcher")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ul className="grid gap-1" aria-label="Agent roster">
        {AGENTS.map((agent) => (
          <AgentRosterItem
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
