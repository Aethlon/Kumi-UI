import * as React from "react"

import { CompliancePanel, type ComplianceControl } from "@kumi/ui/compliance-panel"
import { Button } from "@kumi/ui/button"

const INITIAL: ComplianceControl[] = [
  { id: "c1", label: "MFA enforced for admins", framework: "SOC 2 · CC6.1", status: "pass", detail: "Verified 12 days ago" },
  { id: "c2", label: "Session timeout ≤ 15 min", framework: "SOC 2 · CC6.6", status: "fail", detail: "Currently 60 min" },
  { id: "c3", label: "Quarterly access review", framework: "ISO 27001 · A.9.2", status: "warning", detail: "Due Friday" },
  { id: "c4", label: "Vendor risk reassessment", framework: "GDPR · Art. 28", status: "pending" },
  { id: "c5", label: "Encryption at rest", framework: "SOC 2 · CC6.7", status: "pass", detail: "AES-256 · KMS managed" },
]

export function CompliancePanelExample() {
  const [controls, setControls] = React.useState(INITIAL)
  const [lastSelected, setLastSelected] = React.useState<string | null>(null)

  function remediateFirstFailure() {
    setControls((prev) => {
      const index = prev.findIndex((control) => control.status === "fail")
      if (index < 0) return prev
      const next = [...prev]
      next[index] = { ...next[index], status: "pass", detail: "Remediated just now" }
      return next
    })
  }

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <CompliancePanel
        title="Q3 readiness"
        description="Controls are scored live as their status changes."
        controls={controls}
        onControlSelect={(control) => setLastSelected(control.label)}
      />
      <div className="flex flex-wrap items-center gap-2 px-1">
        <Button type="button" size="sm" variant="secondary" onClick={remediateFirstFailure}>
          Remediate first failure
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-[0.7rem] text-muted-foreground">
          {lastSelected ? `SELECTED · ${lastSelected.toUpperCase()}` : "SELECT A CONTROL"}
        </span>
      </div>
    </div>
  )
}

export default CompliancePanelExample
