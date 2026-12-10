import { useState } from "react"

import { ComplianceCard } from "@kumi/ui/compliance-card"

export function ComplianceCardExample() {
  const [reviewed, setReviewed] = useState(false)
  return (
    <div className="grid w-full max-w-md gap-3">
      <ComplianceCard
        title="Access control"
        framework="SOC 2 CC6.1"
        status="partial"
        progress={68}
        evidenceCount={24}
        nextReview="2026-09-30"
        acknowledged={reviewed}
        onAcknowledge={() => setReviewed(true)}
      />
      <ComplianceCard
        title="Encryption at rest"
        framework="ISO 27001 A.10.1"
        status="compliant"
        progress={100}
        evidenceCount={41}
        nextReview="2026-11-15"
      />
    </div>
  )
}

export default ComplianceCardExample
