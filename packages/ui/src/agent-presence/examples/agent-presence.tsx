import * as React from "react"

import { Button } from "@kumi/ui/button"
import { AgentPresence, type AgentPresenceValue } from "@kumi/ui/agent-presence"

const CYCLE: AgentPresenceValue[] = ["online", "busy", "idle", "offline"]

export default function AgentPresenceExample() {
  const [index, setIndex] = React.useState(0)
  const presence = CYCLE[index % CYCLE.length]

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <AgentPresence presence={presence} />
        <AgentPresence presence={presence} detail={presence === "offline" ? "LAST SEEN 08:42" : "RELAY EU-1"} />
        <AgentPresence presence={presence} dotOnly />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          className="min-h-9 sm:min-h-7"
          onClick={() => setIndex((current) => (current + 1) % CYCLE.length)}
        >
          Cycle presence
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
          {presence}
        </span>
      </div>
    </div>
  )
}
