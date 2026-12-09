import * as React from "react"

import { AgentRoster } from "@kumi/ui/agent-roster"
import { Card } from "@kumi/ui/card"

const AGENTS = [
  { name: "Orchestrator", role: "Task decomposition", status: "running" as const, task: "3 / 5 steps" },
  { name: "Explorer", role: "Repository analysis", status: "complete" as const },
  { name: "Builder", role: "Implementation", status: "busy" as const, task: "settings.tsx" },
  { name: "Reviewer", role: "Validation", status: "idle" as const },
]

/* Rows are real buttons: click one to select it, Tab + Enter work too. */
export default function AgentRosterDemo() {
  const [selected, setSelected] = React.useState("Orchestrator")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Card size="sm" className="w-full p-2">
        <AgentRoster agents={AGENTS} selectedName={selected} onSelect={(agent) => setSelected(agent.name)} />
      </Card>
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Selected · {selected}
      </p>
    </div>
  )
}
