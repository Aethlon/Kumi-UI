import * as React from "react"

import { AgentControls, type AgentControlsStatus } from "@kumi/ui/agent-controls"

export default function AgentControlsDemo() {
  const [status, setStatus] = React.useState<AgentControlsStatus>("running")
  const [last, setLast] = React.useState("none")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <AgentControls
        agentName="Researcher"
        status={status}
        stepLabel="STEP 12 / 40"
        elapsed="03:42"
        onStatusChange={(next) => {
          setStatus(next)
          setLast(next)
        }}
        onRestart={() => setLast("restart")}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        STATUS / {status.toUpperCase()} · LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
