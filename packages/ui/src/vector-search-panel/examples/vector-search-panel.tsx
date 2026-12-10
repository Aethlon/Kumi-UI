import { useState } from "react"

import { VectorSearchPanel } from "@kumi/ui/vector-search-panel"
import { Button } from "@kumi/ui/button"
import { Input } from "@kumi/ui/input"

import type { VectorSearchResult } from "../vector-search-panel.types"

const RESULTS: VectorSearchResult[] = [
  { id: "v1", title: "Q4 revenue reconciliation", source: "finance_docs", kind: "chunk", score: 0.97, snippet: "Net revenue for Q4 after refunds and credits, reconciled against the ledger export." },
  { id: "v2", title: "Enterprise ARR by segment", source: "finance_docs", kind: "chunk", score: 0.93, snippet: "ARR split by segment with the top ten accounts called out." },
  { id: "v3", title: "Pricing change follow-up", source: "notes", kind: "chunk", score: 0.88, snippet: "Notes from the pricing review: watch conversion on mobile after the change." },
  { id: "v4", title: "Churn cohort analysis", source: "analytics", kind: "doc", score: 0.81, snippet: "Monthly churn by cohort and plan tier for the last four quarters." },
  { id: "v5", title: "Support macro audit", source: "support", kind: "doc", score: 0.64, snippet: "Audit of canned replies against current policy wording." },
]

export default function VectorSearchPanelDemo() {
  const [filter, setFilter] = useState("")
  const [threshold, setThreshold] = useState(0)
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null)

  const visible = RESULTS.filter((result) => {
    const text = `${result.title} ${result.source ?? ""}`.toLowerCase()
    return result.score >= threshold && text.includes(filter.trim().toLowerCase())
  })

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Input
        aria-label="Filter results"
        placeholder="Filter by title or source…"
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
      />
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          variant={threshold === 0 ? "secondary" : "ghost"}
          aria-pressed={threshold === 0}
          onClick={() => setThreshold(0)}
        >
          All scores
        </Button>
        <Button
          type="button"
          size="sm"
          variant={threshold === 0.9 ? "secondary" : "ghost"}
          aria-label="At least 0.90"
          aria-pressed={threshold === 0.9}
          onClick={() => setThreshold(0.9)}
        >
          ≥ 0.90
        </Button>
        <Button
          type="button"
          size="sm"
          variant={threshold === 0.7 ? "secondary" : "ghost"}
          aria-label="At least 0.70"
          aria-pressed={threshold === 0.7}
          onClick={() => setThreshold(0.7)}
        >
          ≥ 0.70
        </Button>
      </div>
      <VectorSearchPanel
        query="quarterly revenue and churn"
        results={visible}
        onSelectResult={(result) => setSelectedTitle(result.title)}
      />
      {selectedTitle ? (
        <p aria-live="polite" className="text-sm font-normal text-muted-foreground">
          Selected: <span className="text-foreground">{selectedTitle}</span>
        </p>
      ) : null}
    </div>
  )
}
