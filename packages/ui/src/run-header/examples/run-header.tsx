import * as React from "react"

import { RunHeader } from "@kumi/ui/run-header"
import type { WorkerStatusValue } from "@kumi/ui/run-header"

export default function RunHeaderExample() {
  const [paused, setPaused] = React.useState(false)
  const [attempts, setAttempts] = React.useState(1)
  const [cancelled, setCancelled] = React.useState(false)
  const status: WorkerStatusValue = cancelled ? "failed" : "running"

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <RunHeader
        title="Theme toggles wiring"
        runId="#4821"
        status={status}
        statusLabel={cancelled ? "Cancelled" : undefined}
        subtitle="triggered by Ava"
        meta={`started 08:42 · attempt ${attempts}`}
        paused={paused}
        onPausedChange={setPaused}
        onRetry={() => {
          setAttempts((value) => value + 1)
          setCancelled(false)
          setPaused(false)
        }}
        onCancel={() => setCancelled(true)}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {cancelled ? "Run cancelled" : paused ? "Run paused" : `Attempt ${attempts}`}
      </p>
    </div>
  )
}
