import * as React from "react"

import { EvidenceCard } from "@kumi/ui/evidence-card"

export function EvidenceCardExample() {
  const [verified, setVerified] = React.useState<string[]>([])

  function toggle(id: string, title: string, next: boolean) {
    setVerified((prev) =>
      next ? [...prev, title] : prev.filter((item) => item !== title),
    )
    void id
  }

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <EvidenceCard
        title="Retention schedule v9 §4.2"
        source={{ label: "Records policy", host: "policy.example.com", url: "https://example.com/policy" }}
        excerpt="Customer records are retained for seven years after account closure, then anonymised in place. Backups expire on the same schedule; legal holds suspend deletion until released by counsel."
        confidence={87}
        kind="document"
        onVerifiedChange={(next) => toggle("e1", "Retention schedule", next)}
      />
      <EvidenceCard
        title="Median consent-withdrawal latency: 41 minutes"
        source={{ label: "Warehouse query", host: "metrics.internal" }}
        excerpt="p50 latency from withdrawal request to suppression across all processors, trailing 30 days."
        confidence={62}
        kind="dataset"
        onVerifiedChange={(next) => toggle("e2", "Consent latency", next)}
      />
      <p aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] text-muted-foreground">
        {verified.length}/2 VERIFIED THIS SESSION
      </p>
    </div>
  )
}

export default EvidenceCardExample
