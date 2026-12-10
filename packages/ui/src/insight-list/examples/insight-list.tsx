import * as React from "react"

import { InsightList, type InsightListItem } from "@kumi/ui/insight-list"

const ITEMS: InsightListItem[] = [
  {
    id: "i1",
    title: "Checkout retries rose after deploy",
    description: "Concentrated on one gateway region.",
    confidence: 87,
    time: "08:42",
  },
  {
    id: "i2",
    title: "Trial conversion is accelerating",
    description: "Seven-day starts up 12% week over week.",
    confidence: 74,
    time: "09:15",
  },
  {
    id: "i3",
    title: "Support tags keep shifting to billing",
    description: "Billing leads new tickets for a third day.",
    confidence: 61,
    time: "10:03",
  },
  {
    id: "i4",
    title: "Stale feature flags detected",
    description: "Four flags untouched for 30 days.",
    confidence: 38,
    time: "11:20",
  },
]

export default function InsightListDemo() {
  const [selectedId, setSelectedId] = React.useState<string | undefined>("i2")
  const selected = ITEMS.find((item) => item.id === selectedId)

  return (
    <div className="grid w-full max-w-xl gap-3">
      <InsightList
        items={ITEMS}
        selectedId={selectedId}
        onSelect={(item) => setSelectedId(item.id)}
      />
      <p className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
        Selected: {selected ? `${selected.id} · ${selected.confidence}%` : "none"}
      </p>
    </div>
  )
}
