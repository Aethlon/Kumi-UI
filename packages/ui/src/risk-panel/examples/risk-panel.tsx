import { useState } from "react"

import { RiskPanel, type RiskPanelRisk } from "@kumi/ui/risk-panel"

import { Button } from "../../button/button"

const RISKS: RiskPanelRisk[] = [
  { id: "r1", title: "Data pipeline outage", level: "critical", likelihood: 6, impact: 9 },
  { id: "r2", title: "Vendor lock-in", level: "high", likelihood: 7, impact: 6 },
  { id: "r3", title: "Hiring freeze", level: "medium", likelihood: 5, impact: 5 },
  { id: "r4", title: "Minor UI regression", level: "low", likelihood: 3, impact: 2 },
]

export function RiskPanelExample() {
  const [severity, setSeverity] = useState<"all" | "high">("all")
  const risks = severity === "high" ? RISKS.filter((risk) => risk.level === "high" || risk.level === "critical") : RISKS
  return (
    <div className="grid w-full max-w-md gap-3">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Severity filter">
        <Button type="button" size="sm" variant={severity === "all" ? "default" : "outline"} aria-pressed={severity === "all"} onClick={() => setSeverity("all")}>
          All risks
        </Button>
        <Button type="button" size="sm" variant={severity === "high" ? "default" : "outline"} aria-pressed={severity === "high"} onClick={() => setSeverity("high")}>
          High and critical
        </Button>
      </div>
      <RiskPanel risks={risks} />
    </div>
  )
}

export default RiskPanelExample
