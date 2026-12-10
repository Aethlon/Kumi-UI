import { useState } from "react"

import { DiagnosticsCard } from "@kumi/ui/diagnostics-card"
import type { DiagnosticCheck } from "@kumi/ui/diagnostics-card"

const CHECKS: DiagnosticCheck[] = [
  { id: "api", label: "API reachable", status: "pass", detail: "42 ms" },
  { id: "db", label: "Database", status: "pass", detail: "Primary · healthy" },
  { id: "queue", label: "Queue depth", status: "warn", detail: "128 jobs waiting" },
  { id: "index", label: "Search index", status: "fail", detail: "Replica lag 41 s" },
]

export default function DiagnosticsCardDemo() {
  const [lastRun, setLastRun] = useState("Not run yet")

  return (
    <div className="grid w-full max-w-sm gap-3">
      <DiagnosticsCard checks={CHECKS} onRunComplete={(checks) => {
        const failed = checks.filter((check) => check.status === "fail").length
        setLastRun(failed > 0 ? `Finished · ${failed} failing` : "Finished · all passing")
      }} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {lastRun.toUpperCase()}
      </p>
    </div>
  )
}
