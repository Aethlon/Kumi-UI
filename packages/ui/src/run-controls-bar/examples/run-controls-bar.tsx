import * as React from "react"

import { RunControlsBar } from "@kumi/ui/run-controls-bar"

export default function RunControlsBarDemo() {
  const [state, setState] = React.useState("running")
  const [restarts, setRestarts] = React.useState(0)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <RunControlsBar
        runId="RUN-0420"
        initialState="running"
        onStateChange={setState}
        onRestart={() => setRestarts((n) => n + 1)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        STATE / {state.toUpperCase()} · RESTARTS {restarts}
      </p>
    </div>
  )
}
