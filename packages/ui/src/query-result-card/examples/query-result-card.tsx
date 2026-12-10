import { useState } from "react"

import { QueryResultCard } from "@kumi/ui/query-result-card"
import { Button } from "@kumi/ui/button"

import type { QueryResultRow } from "../query-result-card.types"

const ROWS: QueryResultRow[] = [
  { id: "r1", label: "Enterprise", value: 1842000, confidence: 0.96, meta: "segment · ARR" },
  { id: "r2", label: "Growth", value: 1438000, confidence: 0.91, meta: "segment · ARR" },
  { id: "r3", label: "Starter", value: 612000, confidence: 0.74, meta: "segment · ARR" },
  { id: "r4", label: "Self-serve trial", value: 98400, confidence: 0.43, meta: "segment · ARR" },
]

type SortMode = "confidence" | "value"

export default function QueryResultCardDemo() {
  const [sort, setSort] = useState<SortMode>("confidence")
  const rows = [...ROWS].sort((a, b) =>
    sort === "confidence" ? b.confidence - a.confidence : Number(b.value) - Number(a.value),
  )

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <QueryResultCard
        query="revenue by segment, last quarter"
        rows={rows}
        footerCaption="ran in 212ms"
      />
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          variant={sort === "confidence" ? "secondary" : "ghost"}
          aria-pressed={sort === "confidence"}
          onClick={() => setSort("confidence")}
        >
          Sort by confidence
        </Button>
        <Button
          type="button"
          size="sm"
          variant={sort === "value" ? "secondary" : "ghost"}
          aria-pressed={sort === "value"}
          onClick={() => setSort("value")}
        >
          Sort by value
        </Button>
      </div>
    </div>
  )
}
