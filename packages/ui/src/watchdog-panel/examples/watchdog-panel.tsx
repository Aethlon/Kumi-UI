import * as React from "react"

import { WatchdogPanel } from "@kumi/ui/watchdog-panel"
import type { WatchdogCheck } from "@kumi/ui/watchdog-panel"

const INITIAL: WatchdogCheck[] = [
  { id: "api", label: "API health", status: "healthy", lastRun: "08:42", interval: "every 30s" },
  { id: "db", label: "Database", status: "degraded", lastRun: "08:41", interval: "every 1m", detail: "Replica lag 41s" },
  { id: "queue", label: "Job queue", status: "healthy", lastRun: "08:42", interval: "every 30s" },
]

export function WatchdogPanelExample() {
  const [checks, setChecks] = React.useState<WatchdogCheck[]>(INITIAL)

  function checkNow(id: string) {
    setChecks((current) =>
      current.map((check) =>
        check.id === id
          ? { ...check, status: "healthy", lastRun: "just now", detail: undefined }
          : check,
      ),
    )
  }

  return (
    <div className="grid w-full max-w-md gap-3">
      <WatchdogPanel checks={checks} onCheckNow={checkNow} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {checks.every((check) => check.status === "healthy")
          ? "ALL CHECKS HEALTHY AFTER RE-RUN"
          : "RE-RUN A CHECK TO UPDATE ITS LAST-RUN TIME"}
      </p>
    </div>
  )
}
