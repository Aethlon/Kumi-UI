import { useState } from "react"

import { RiskList, type RiskListItem } from "@kumi/ui/risk-list"

import { Button } from "../../button/button"

const RISKS: RiskListItem[] = [
  { id: "r1", title: "API rate-limit breach", level: "critical", likelihood: 8, impact: 8, owner: "Platform" },
  { id: "r2", title: "Stale feature flags", level: "medium", likelihood: 5, impact: 4, owner: "Growth" },
  { id: "r3", title: "Docs drift", level: "low", likelihood: 4, impact: 2, owner: "Docs" },
]

export function RiskListExample() {
  const [criticalOnly, setCriticalOnly] = useState(false)
  const risks = criticalOnly ? RISKS.filter((risk) => risk.level === "critical") : RISKS
  return (
    <div className="grid w-full max-w-md gap-3">
      <RiskList risks={risks} />
      <div className="flex justify-end">
        <Button type="button" size="sm" variant="outline" aria-pressed={criticalOnly} onClick={() => setCriticalOnly((v) => !v)}>
          {criticalOnly ? "Show all risks" : "Critical only"}
        </Button>
      </div>
    </div>
  )
}

export default RiskListExample
