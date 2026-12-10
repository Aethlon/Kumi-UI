import * as React from "react"

import { DiagnosticsPanelPro } from "@kumi/ui/diagnostics-panel-pro"
import type { DiagnosticsProCheck } from "@kumi/ui/diagnostics-panel-pro"

const CHECKS: DiagnosticsProCheck[] = [
  { id: "api", label: "API reachable", status: "pass", detail: "42 ms", duration: "42 ms", group: "Network" },
  { id: "dns", label: "DNS resolution", status: "pass", detail: "1.2 ms", duration: "1 ms", group: "Network" },
  { id: "db", label: "Database", status: "warn", detail: "Replica lag 41s", group: "Storage" },
  { id: "index", label: "Search index", status: "fail", detail: "Replica down", duration: "12 ms", group: "Storage" },
]

export function DiagnosticsPanelProExample() {
  const [lastRun, setLastRun] = React.useState("Not run yet")

  return (
    <div className="grid w-full max-w-md gap-3">
      <DiagnosticsPanelPro
        checks={CHECKS}
        onRunComplete={(checks) => {
          const failed = checks.filter((check) => check.status === "fail").length
          setLastRun(failed > 0 ? `Finished · ${failed} failing` : "Finished · all passing")
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {lastRun.toUpperCase()}
      </p>
    </div>
  )
}
