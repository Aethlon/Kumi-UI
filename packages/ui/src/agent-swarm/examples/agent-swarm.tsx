import * as React from "react"

import { AgentControls } from "@kumi/ui/agent-controls"
import { AgentSwarm } from "@kumi/ui/agent-swarm"

export default function AgentSwarmDemo() {
  const [selected, setSelected] = React.useState("Researcher")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <AgentSwarm
        name="Launch swarm"
        description="Three agents shipping the launch brief together."
        selectedName={selected}
        onSelectMember={(member) => setSelected(member.name)}
        footer={<AgentControls agentName="Launch swarm" stepLabel="PHASE 2 / 5" />}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED MEMBER / {selected.toUpperCase()}
      </p>
    </div>
  )
}
