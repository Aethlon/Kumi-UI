import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ReadingIndicator } from "@kumi/ui/reading-indicator"
import type { ReadingIndicatorStatus } from "@kumi/ui/reading-indicator"

const STATUSES: { id: ReadingIndicatorStatus; label: string }[] = [
  { id: "sent", label: "Sent" },
  { id: "delivered", label: "Delivered" },
  { id: "seen", label: "Seen" },
  { id: "typing", label: "Typing" },
]

export function ReadingIndicatorExample() {
  const [status, setStatus] = React.useState<ReadingIndicatorStatus>("seen")

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <div className="flex flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-surface)]">
        <p className="text-sm font-normal text-foreground">
          The patch is ready on the feature branch.
        </p>
        <ReadingIndicator status={status} timestamp={status === "typing" ? undefined : "08:42"} />
      </div>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Reading state">
        {STATUSES.map((entry) => (
          <Button
            key={entry.id}
            size="sm"
            variant={status === entry.id ? "secondary" : "ghost"}
            aria-pressed={status === entry.id}
            onClick={() => setStatus(entry.id)}
          >
            {entry.label}
          </Button>
        ))}
      </div>
    </div>
  )
}

export default ReadingIndicatorExample
