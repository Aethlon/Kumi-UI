import * as React from "react"

import { AgentMenu } from "@kumi/ui/agent-menu"

export default function AgentMenuDemo() {
  const [last, setLast] = React.useState("none")
  const [paused, setPaused] = React.useState(false)

  return (
    <div className="flex flex-col gap-3">
      <AgentMenu
        agentName="Researcher"
        status={paused ? "paused" : "running"}
        onSelect={(id) => {
          setLast(id)
          if (id === "pause") setPaused(true)
          if (id === "resume") setPaused(false)
          if (id === "stop") setPaused(false)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()} · {paused ? "PAUSED" : "RUNNING"}
      </p>
    </div>
  )
}
