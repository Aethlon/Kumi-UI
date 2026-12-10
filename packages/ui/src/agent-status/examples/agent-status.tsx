import * as React from "react"

import { Button } from "@kumi/ui/button"
import { AgentStatus, type AgentStatusValue } from "@kumi/ui/agent-status"

const CYCLE: AgentStatusValue[] = ["running", "online", "paused", "complete", "error", "idle"]

export default function AgentStatusExample() {
  const [index, setIndex] = React.useState(0)
  const status = CYCLE[index % CYCLE.length]

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <AgentStatus status={status} display="pill" />
        <AgentStatus status={status} display="inline" />
        <AgentStatus status={status} display="dot" />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          className="min-h-9 sm:min-h-7"
          onClick={() => setIndex((current) => (current + 1) % CYCLE.length)}
        >
          Cycle status
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
          {status}
        </span>
      </div>
    </div>
  )
}
