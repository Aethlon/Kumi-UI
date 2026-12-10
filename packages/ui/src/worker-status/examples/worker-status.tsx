import * as React from "react"

import { Button } from "@kumi/ui/button"
import { WorkerStatus, type WorkerStatusValue } from "@kumi/ui/worker-status"

const STATUSES: WorkerStatusValue[] = ["running", "waiting", "queued", "done", "failed", "paused"]

export default function WorkerStatusExample() {
  const [status, setStatus] = React.useState<WorkerStatusValue>("running")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Worker status">
        {STATUSES.map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={status === value ? "default" : "secondary"}
            aria-pressed={status === value}
            onClick={() => setStatus(value)}
            className="min-h-11 sm:min-h-7"
          >
            {value}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border/35 bg-card p-4">
        <WorkerStatus status={status} size="md" />
        <WorkerStatus status={status} appearance="plain" />
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Status: {status}
      </p>
    </div>
  )
}
