import * as React from "react"

import { AuditTrail, type AuditTrailEntry } from "@kumi/ui/audit-trail"
import { Button } from "@kumi/ui/button"

const BASE: AuditTrailEntry[] = [
  { id: "e1", actor: { name: "Mara Jensen", role: "Data steward" }, action: "created dataset", target: "cohort_q3 · 4,182 rows", timestamp: "2026-09-14 · 08:42 UTC", hash: "sha256 · 9f2c…a41b", kind: "creation", location: "eu-west-1" },
  { id: "e2", actor: { name: "Dev Patel", role: "Analyst" }, action: "changed schema", target: "added column region_code", timestamp: "2026-09-14 · 09:02 UTC", hash: "sha256 · 77d0…04be", kind: "change" },
  { id: "e3", actor: { name: "Priya Nair", role: "Approver" }, action: "approved export", target: "cohort_q3.csv", timestamp: "2026-09-14 · 09:15 UTC", hash: "sha256 · b3e8…19f0", kind: "approval", status: "verified" },
  { id: "e4", actor: { name: "System policy", role: "Automation" }, action: "flagged access", target: "unusual sign-in location", timestamp: "2026-09-14 · 09:31 UTC", hash: "sha256 · cc33…d201", kind: "flag", status: "flagged" },
]

export function AuditTrailExample() {
  const [entries, setEntries] = React.useState(BASE)

  function appendEntry() {
    setEntries((prev) => [
      ...prev,
      {
        id: `e${prev.length + 1}`,
        actor: { name: "Dev Patel", role: "Analyst" },
        action: "viewed lineage",
        target: "cohort_q3 upstream sources",
        timestamp: "2026-09-14 · 09:48 UTC",
        hash: "sha256 · 51aa…e903",
        kind: "change",
      },
    ])
  }

  return (
    <div className="flex w-full min-w-0 max-w-lg flex-col gap-3">
      <AuditTrail
        title="cohort_q3 lineage"
        description="Newest last. Verify any hash inline to confirm the chain."
        entries={entries}
      />
      <Button type="button" size="sm" variant="secondary" onClick={appendEntry} className="w-fit">
        Append entry
      </Button>
    </div>
  )
}

export default AuditTrailExample
