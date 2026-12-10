import * as React from "react"

import { InsightPanel, type InsightPanelItem } from "@kumi/ui/insight-panel"

const ITEMS: InsightPanelItem[] = [
  {
    id: "i1",
    title: "Checkout retries rose after deploy",
    description: "Retry volume climbed 18% in the hour after release 4.2.1.",
    category: "risk",
    confidence: 87,
    time: "08:42",
    source: "RUN #A013F",
  },
  {
    id: "i2",
    title: "Trial conversion is accelerating",
    description: "Seven-day trial starts are up 12% week over week.",
    category: "growth",
    confidence: 74,
    time: "09:15",
    source: "RUN #A0140",
  },
  {
    id: "i3",
    title: "Support tags keep shifting to billing",
    description: "Billing intents now lead new tickets for the third day.",
    category: "quality",
    confidence: 61,
    time: "10:03",
    source: "RUN #A0144",
  },
  {
    id: "i4",
    title: "Peak load moved one hour earlier",
    description: "The morning peak now lands at 09:00 instead of 10:00.",
    category: "growth",
    confidence: 82,
    time: "10:40",
    source: "RUN #A0151",
  },
  {
    id: "i5",
    title: "Stale feature flags detected",
    description: "Four flags have not been evaluated in 30 days.",
    category: "risk",
    confidence: 45,
    time: "11:20",
    source: "RUN #A0158",
  },
]

export default function InsightPanelDemo() {
  const [selectedId, setSelectedId] = React.useState<string | undefined>("i1")
  const selected = ITEMS.find((item) => item.id === selectedId)

  return (
    <div className="grid w-full max-w-xl gap-3">
      <InsightPanel
        title="Insights"
        subtitle="Generated from the latest run"
        items={ITEMS}
        selectedId={selectedId}
        onSelect={(item) => setSelectedId(item.id)}
      />
      <p className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
        Selected: {selected ? selected.id : "none"}
      </p>
    </div>
  )
}
