import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ResearcherPanel, type ResearcherSource } from "@kumi/ui/researcher-panel"

const INITIAL: ResearcherSource[] = [
  {
    id: "src1",
    title: "Pricing engine specification",
    source: "Internal handbook",
    domain: "handbook.internal",
    excerpt: "Rounding is half-up at the line-total step, before tax is applied.",
    status: "done",
    confidence: "high",
  },
  {
    id: "src2",
    title: "Currency rounding announcement",
    source: "Finance bulletin",
    domain: "finance.example.com",
    excerpt: "Totals may shift by a cent on multi-line orders after the patch.",
    status: "running",
    confidence: "medium",
  },
  {
    id: "src3",
    title: "Legacy invoice archive sample",
    source: "Archive export",
    domain: "archive.internal",
    excerpt: "Invoices pre-dating the migration use banker's rounding instead.",
    status: "pending",
    confidence: "low",
  },
]

const SEQUENCE: ResearcherSource["status"][] = ["pending", "running", "failed", "done"]

function nextStatus(status: ResearcherSource["status"]): ResearcherSource["status"] {
  const index = SEQUENCE.indexOf(status)
  return SEQUENCE[(index + 1) % SEQUENCE.length] ?? "pending"
}

export function ResearcherPanelExample() {
  const [sources, setSources] = React.useState(INITIAL)

  const advance = (id: string) =>
    setSources((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: nextStatus(s.status) } : s)),
    )

  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <ResearcherPanel
        title="Rounding research"
        subtitle="Advance a source to cycle unread, reading, failed, read"
        sources={sources}
        onAdvanceSource={advance}
      />
      <div className="flex gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => setSources(INITIAL)}>
          Reset sources
        </Button>
      </div>
    </div>
  )
}
