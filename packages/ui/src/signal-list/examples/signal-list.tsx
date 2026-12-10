import * as React from "react"

import { SignalList, type SignalListItem } from "@kumi/ui/signal-list"

const ITEMS: SignalListItem[] = [
  {
    id: "s1",
    label: "Checkout latency",
    value: "184",
    unit: "ms p95",
    delta: -8.2,
    invertDelta: true,
    status: "healthy",
    data: [240, 228, 221, 210, 205, 198, 192, 184],
  },
  {
    id: "s2",
    label: "Error rate",
    value: "0.42",
    unit: "% requests",
    delta: 3.1,
    invertDelta: true,
    status: "warning",
    data: [0.3, 0.34, 0.31, 0.38, 0.36, 0.4, 0.39, 0.42],
  },
  {
    id: "s3",
    label: "Active trials",
    value: "1,284",
    unit: "accounts",
    delta: 12.4,
    status: "healthy",
    data: [900, 960, 1010, 1080, 1140, 1190, 1240, 1284],
  },
  {
    id: "s4",
    label: "Queue depth",
    value: "412",
    unit: "jobs",
    delta: 38.9,
    invertDelta: true,
    status: "critical",
    data: [180, 220, 260, 300, 340, 365, 390, 412],
  },
]

export default function SignalListDemo() {
  const [selectedId, setSelectedId] = React.useState<string | undefined>("s1")
  const selected = ITEMS.find((item) => item.id === selectedId)

  return (
    <div className="grid w-full max-w-xl gap-3">
      <SignalList
        items={ITEMS}
        selectedId={selectedId}
        onSelect={(item) => setSelectedId(item.id)}
      />
      <p className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
        Selected: {selected ? `${selected.id} · ${selected.status}` : "none"}
      </p>
    </div>
  )
}
