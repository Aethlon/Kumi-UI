import * as React from "react"

import { VerdictCard, type VerdictOutcome } from "@kumi/ui/verdict-card"
import { Button } from "@kumi/ui/button"

const OUTCOMES: VerdictOutcome[] = ["approved", "needs-review", "escalated", "rejected"]

const COPY: Record<VerdictOutcome, { title: string; summary: string }> = {
  approved: {
    title: "Retention export approved",
    summary: "The Q3 customer export may proceed under the seven-year schedule.",
  },
  "needs-review": {
    title: "Export needs review",
    summary: "Two rows lack a consent receipt; confirm coverage before export.",
  },
  escalated: {
    title: "Export escalated to counsel",
    summary: "A legal hold conflicts with the requested deletion window.",
  },
  rejected: {
    title: "Export rejected",
    summary: "The destination bucket is not covered by the data-processing agreement.",
  },
}

export function VerdictCardExample() {
  const [index, setIndex] = React.useState(0)
  const outcome = OUTCOMES[index % OUTCOMES.length]
  const copy = COPY[outcome]

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <VerdictCard
        key={outcome}
        title={copy.title}
        summary={copy.summary}
        outcome={outcome}
        decidedBy={{ name: "Priya Nair", role: "Approver" }}
        decidedAt="2026-09-14 · 09:15 UTC"
        confidence={outcome === "approved" ? 92 : 64}
        reasons={[
          "Consent coverage verified for all 4,182 rows",
          "Legal hold check returned no conflicts",
          "Destination bucket is inside the EU region",
        ]}
      />
      <Button
        type="button"
        size="sm"
        variant="secondary"
        onClick={() => setIndex((prev) => prev + 1)}
        className="w-fit"
      >
        Next outcome
      </Button>
    </div>
  )
}

export default VerdictCardExample
