import * as React from "react"

import { DiagnosticsPanelPro } from "@kumi/ui/diagnostics-panel-pro"
import type { DiagnosticsProCheck } from "@kumi/ui/diagnostics-panel-pro"

const CHECKS: DiagnosticsProCheck[] = [
  { id: "api", label: "API reachable", status: "pass", detail: "42 ms", duration: "42 ms", group: "Network" },
  { id: "dns", label: "DNS resolution", status: "pass", detail: "1.2 ms", duration: "1 ms", group: "Network" },
  { id: "db", label: "Database", status: "warn", detail: "Replica lag 41s", group: "Storage" },
  { id: "index", label: "Search index", status: "fail", detail: "Replica down", duration: "12 ms", group: "Storage" },
]

const VARIANTS: DiagnosticsProCheck[][] = [
  CHECKS,
  CHECKS.map((check) =>
    check.id === "db" ? { ...check, status: "pass" as const, detail: "lag 0s" } : check,
  ),
  CHECKS.map((check) =>
    check.id === "index" ? { ...check, status: "warn" as const, detail: "Replica lagging" } : check,
  ),
]

export function DiagnosticsPanelProExample() {
  const [step, setStep] = React.useState(0)
  const [handoff, setHandoff] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [lastRun, setLastRun] = React.useState("Not run yet")

  React.useEffect(() => {
    if (handoff || paused) return
    if (typeof window === "undefined" || !window.matchMedia) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => setStep((value) => (value + 1) % VARIANTS.length), 2600)
    return () => window.clearInterval(timer)
  }, [handoff, paused])

  const checks = VARIANTS[step] ?? CHECKS

  return (
    <div
      className="grid w-full max-w-md gap-3"
      onPointerDown={() => setHandoff(true)}
      onKeyDown={() => setHandoff(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <DiagnosticsPanelPro
        checks={checks}
        onRunComplete={(runChecks) => {
          const failed = runChecks.filter((check) => check.status === "fail").length
          setLastRun(failed > 0 ? `Finished · ${failed} failing` : "Finished · all passing")
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {lastRun.toUpperCase()}
      </p>
    </div>
  )
}

export default DiagnosticsPanelProExample
