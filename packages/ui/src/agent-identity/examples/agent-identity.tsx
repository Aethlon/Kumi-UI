import * as React from "react"

import { Button } from "@kumi/ui/button"
import { AgentIdentity, type AgentIdentityStatus } from "@kumi/ui/agent-identity"

const CYCLE: AgentIdentityStatus[] = ["running", "online", "idle", "complete", "error"]

export default function AgentIdentityExample() {
  const [index, setIndex] = React.useState(0)
  const status = CYCLE[index % CYCLE.length]

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <AgentIdentity
        name="Atlas"
        role="Indexer"
        model="ATLAS-2"
        code="#A013F"
        status={status}
        variant="default"
        aria-label={`Atlas, status ${status}`}
      />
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
          Status / {status}
        </span>
      </div>
    </div>
  )
}
