import { useState } from "react"

import { Button } from "@kumi/ui/button"
import { CostBreakdown, type CostBreakdownItem } from "@kumi/ui/cost-breakdown"

const ITEMS: CostBreakdownItem[] = [
  { label: "gpt-5 · reasoning", cost: 3.84, calls: 412, tokens: 512000 },
  { label: "gpt-5 · chat", cost: 0.92, calls: 618, tokens: 388000 },
  { label: "vector_search", cost: 0.31, calls: 210, tokens: 96000 },
  { label: "fetch_telemetry", cost: 0.14, calls: 96, tokens: 41000 },
]

export function CostBreakdownExample() {
  const [sorted, setSorted] = useState(false)
  const items = sorted ? [...ITEMS].sort((a, b) => b.cost - a.cost) : [...ITEMS].reverse()
  return (
    <div className="grid w-full max-w-md gap-3">
      <CostBreakdown items={items} />
      <Button type="button" size="sm" variant="secondary" className="w-fit" onClick={() => setSorted((value) => !value)}>
        {sorted ? "Show run order" : "Sort by cost"}
      </Button>
    </div>
  )
}
