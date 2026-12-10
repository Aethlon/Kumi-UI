import * as React from "react"

import { AgentMenu } from "@kumi/ui/agent-menu"
import { AgentProfile } from "@kumi/ui/agent-profile"

export default function AgentProfileDemo() {
  const [last, setLast] = React.useState("none")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <AgentProfile
        name="Researcher"
        role="Web research"
        idLabel="#A013F"
        description="Reads sources, cites claims and hands drafts back for review."
        status="running"
        meta={[
          { label: "Model", value: "spark-4" },
          { label: "Steps", value: "12 / 40" },
          { label: "Tool calls", value: "38" },
          { label: "Spend", value: "$0.42" },
        ]}
        actions={<AgentMenu agentName="Researcher" status="running" iconOnly onSelect={(id) => setLast(id)} />}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
