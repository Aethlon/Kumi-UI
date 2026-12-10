import * as React from "react"

import { AuditCardPro } from "@kumi/ui/audit-card-pro"

export function AuditCardProExample() {
  const [verifiedCount, setVerifiedCount] = React.useState(0)

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <AuditCardPro
        actor={{ name: "Mara Jensen", role: "Data steward" }}
        action="exported dataset"
        target="customer_export_2026.csv · 4,182 rows"
        timestamp="2026-09-14 · 08:42 UTC"
        hash="sha256 · 9f2c7a…a41b"
        location="eu-west-1"
        onVerifyChange={(verified) =>
          setVerifiedCount((prev) => (verified ? prev + 1 : Math.max(0, prev - 1)))
        }
      />
      <AuditCardPro
        actor={{ name: "System policy", role: "Automation", initials: "SY" }}
        action="rotated signing key"
        target="Signing key set v14 retired"
        timestamp="2026-09-13 · 23:05 UTC"
        hash="sha256 · 04be91…77d0"
        status="flagged"
      />
      <p aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] text-muted-foreground">
        {verifiedCount} VERIFIED IN THIS SESSION
      </p>
    </div>
  )
}

export default AuditCardProExample
