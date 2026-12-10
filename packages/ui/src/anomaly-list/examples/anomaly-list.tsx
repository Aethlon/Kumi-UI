import * as React from "react"

import { AnomalyList, type AnomalyListItem } from "@kumi/ui/anomaly-list"

const ITEMS: AnomalyListItem[] = [
  {
    id: "a1",
    title: "Checkout latency above baseline",
    metric: "ms p95",
    observed: "486 ms",
    expected: "352 ms",
    deviationPercent: 38.2,
    tone: "warning",
    time: "08:42",
  },
  {
    id: "a2",
    title: "Error rate spiked on payments",
    metric: "% requests",
    observed: "4.9%",
    expected: "0.8%",
    deviationPercent: 512.5,
    tone: "critical",
    time: "08:57",
  },
  {
    id: "a3",
    title: "Trial starts below forecast",
    metric: "accounts",
    observed: "1,104",
    expected: "1,260",
    deviationPercent: -12.4,
    tone: "info",
    time: "09:15",
  },
]

export default function AnomalyListDemo() {
  const [selectedId, setSelectedId] = React.useState<string | undefined>("a1")
  const selected = ITEMS.find((item) => item.id === selectedId)

  return (
    <div className="grid w-full max-w-xl gap-3">
      <AnomalyList
        items={ITEMS}
        selectedId={selectedId}
        onSelect={(item) => setSelectedId(item.id)}
      />
      <p className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
        Selected: {selected ? `${selected.id} · ${selected.tone}` : "none"}
      </p>
    </div>
  )
}
