import * as React from "react"

import { EvidenceList, type EvidenceListItem } from "@kumi/ui/evidence-list"
import { Button } from "@kumi/ui/button"

const ITEMS: EvidenceListItem[] = [
  { id: "e1", title: "Retention schedule v9 §4.2", source: { label: "Records policy", host: "policy.example.com" }, excerpt: "Seven-year retention, then anonymisation.", confidence: 90, kind: "document" },
  { id: "e2", title: "Median consent-withdrawal latency: 41 min", source: { label: "Warehouse query", host: "metrics.internal" }, excerpt: "p50 across processors, trailing 30 days.", confidence: 62, kind: "dataset" },
  { id: "e3", title: "“Deletion worked first try in staging.”", source: { label: "Interviews", host: "research notes" }, confidence: 45, kind: "quote" },
  { id: "e4", title: "Observed: purge job skipped two partitions", source: { label: "Run log 2026-09-11" }, confidence: 74, kind: "observation" },
]

export function EvidenceListExample() {
  const [items, setItems] = React.useState(ITEMS)
  const [last, setLast] = React.useState<string | null>(null)

  return (
    <div className="flex w-full min-w-0 max-w-lg flex-col gap-3">
      <EvidenceList
        title="Evidence for retention claim"
        description="Verify items to narrow the set a reviewer must check."
        items={items}
        onVerifiedChange={(item, verified) =>
          setLast(`${verified ? "VERIFIED" : "UNVERIFIED"} · ${item.title.toUpperCase()}`)
        }
      />
      <div className="flex flex-wrap items-center gap-2 px-1">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() =>
            setItems((prev) => [
              ...prev,
              {
                id: `e${prev.length + 1}`,
                title: "New run-log observation",
                source: { label: "Run log 2026-09-14" },
                confidence: 55,
                kind: "observation",
              },
            ])
          }
        >
          Add observation
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-[0.7rem] text-muted-foreground">
          {last ?? "NO CHANGES YET"}
        </span>
      </div>
    </div>
  )
}

export default EvidenceListExample
