import * as React from "react"

import { AgentActions, type AgentActionItem } from "@kumi/ui/agent-actions"

export default function AgentActionsDemo() {
  const [last, setLast] = React.useState("none")
  const [paused, setPaused] = React.useState(false)

  const actions: AgentActionItem[] = [
    { id: "inspect", label: "Inspect", variant: "primary" },
    { id: "handoff", label: "Handoff" },
    { id: paused ? "resume" : "pause", label: paused ? "Resume" : "Pause", variant: "secondary" },
    { id: "stop", label: "Stop", variant: "destructive", disabled: paused },
  ]

  return (
    <div className="flex flex-col gap-3">
      <AgentActions
        actions={actions}
        onAction={(id) => {
          setLast(id)
          if (id === "pause") setPaused(true)
          if (id === "resume") setPaused(false)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()} · {paused ? "PAUSED" : "RUNNING"}
      </p>
    </div>
  )
}
