import * as React from "react"

import { Button } from "@kumi/ui/button"
import { AgentAvatar, type AgentAvatarStatus } from "@kumi/ui/agent-avatar"

const CYCLE: AgentAvatarStatus[] = ["running", "online", "busy", "idle", "offline", "error"]

export default function AgentAvatarExample() {
  const [index, setIndex] = React.useState(0)
  const [sigil, setSigil] = React.useState(true)
  const status = CYCLE[index % CYCLE.length]

  return (
    <div className="flex w-full max-w-md flex-col items-start gap-4">
      <div className="flex flex-wrap items-end gap-3">
        <AgentAvatar name="Atlas" size="xs" status={status} sigil={sigil} active={status === "running"} />
        <AgentAvatar name="Atlas" size="sm" status={status} sigil={sigil} active={status === "running"} />
        <AgentAvatar name="Atlas" size="md" status={status} sigil={sigil} active={status === "running"} />
        <AgentAvatar name="Atlas" size="lg" status={status} sigil={sigil} active={status === "running"} />
        <AgentAvatar name="Beacon" size="xl" status="online" sigil={sigil} />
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
        <Button
          type="button"
          size="sm"
          variant={sigil ? "default" : "secondary"}
          aria-pressed={sigil}
          className="min-h-9 sm:min-h-7"
          onClick={() => setSigil((current) => !current)}
        >
          Sigil
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
          {status}
        </span>
      </div>
    </div>
  )
}
