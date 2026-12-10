import * as React from "react"

import { Button } from "@kumi/ui/button"
import { AgentBadge, type AgentBadgeStatus, type AgentBadgeTone } from "@kumi/ui/agent-badge"

const STATUSES: AgentBadgeStatus[] = ["running", "online", "idle", "complete", "error"]
const TONES: AgentBadgeTone[] = ["neutral", "brand", "violet", "cyan", "orange", "emerald"]

export default function AgentBadgeExample() {
  const [statusIndex, setStatusIndex] = React.useState(0)
  const [toneIndex, setToneIndex] = React.useState(1)
  const status = STATUSES[statusIndex % STATUSES.length]
  const tone = TONES[toneIndex % TONES.length]

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <AgentBadge status={status} />
        <AgentBadge model="ATLAS-2" tone={tone} />
        <AgentBadge label="REVIEWER" tone="sky" size="sm" />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          className="min-h-9 sm:min-h-7"
          onClick={() => setStatusIndex((current) => (current + 1) % STATUSES.length)}
        >
          Cycle status
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          className="min-h-9 sm:min-h-7"
          onClick={() => setToneIndex((current) => (current + 1) % TONES.length)}
        >
          Cycle model tone
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
          {status} / {tone}
        </span>
      </div>
    </div>
  )
}
