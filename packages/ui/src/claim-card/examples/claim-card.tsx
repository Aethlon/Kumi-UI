import * as React from "react"

import { ClaimCard, type ClaimVerdict } from "@kumi/ui/claim-card"
import { Button } from "@kumi/ui/button"

const CLAIMS: { claim: string; verdict: ClaimVerdict; supportCount: number; opposeCount: number }[] = [
  { claim: "Backups expire on the same seven-year schedule as live records.", verdict: "supported", supportCount: 4, opposeCount: 1 },
  { claim: "The purge job ran successfully last night.", verdict: "contested", supportCount: 2, opposeCount: 2 },
  { claim: "All partitions were purged in the last run.", verdict: "refuted", supportCount: 0, opposeCount: 3 },
]

export function ClaimCardExample() {
  const [index, setIndex] = React.useState(0)
  const current = CLAIMS[index % CLAIMS.length]

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <ClaimCard
        key={current.claim}
        claim={current.claim}
        verdict={current.verdict}
        supportCount={current.supportCount}
        opposeCount={current.opposeCount}
        confidence={current.verdict === "supported" ? 81 : 54}
        rationale="Sources are listed below the claim; expand to inspect them."
        sources={["Retention schedule v9 §4.2", "Run log 2026-09-11", "Warehouse query · metrics.internal"]}
      />
      <Button
        type="button"
        size="sm"
        variant="secondary"
        onClick={() => setIndex((prev) => prev + 1)}
        className="w-fit"
      >
        Next claim
      </Button>
    </div>
  )
}

export default ClaimCardExample
