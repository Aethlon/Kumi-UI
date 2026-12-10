import { useState } from "react"

import { SmartList, type SmartListItem } from "@kumi/ui/smart-list"

const ITEMS: SmartListItem[] = [
  {
    id: "relay-0420",
    title: "RELAY-0420 retry storm",
    description: "Checkout clients retrying in lockstep after the config push",
    score: 0.54,
    meta: "2m",
    tag: "Risky",
  },
  {
    id: "cache-0117",
    title: "CACHE-0117 eviction spike",
    description: "Hot keys evicted during the traffic ramp",
    score: 0.92,
    meta: "6m",
  },
  {
    id: "search-0091",
    title: "SEARCH-0091 slow shards",
    description: "Two shards behind on segment merges",
    score: 0.71,
    meta: "11m",
    tag: "Watch",
  },
  {
    id: "billing-0004",
    title: "BILLING-0004 webhook lag",
    description: "Provider callbacks delayed by backpressure",
    score: 0.38,
    meta: "18m",
  },
]

export default function SmartListDemo() {
  const [selected, setSelected] = useState("Ranked by the insight engine")

  return (
    <div className="flex w-full max-w-lg flex-col gap-2">
      <SmartList
        title="Attention ranked"
        meta="Insight / live"
        items={ITEMS}
        onSelect={(item) => setSelected(`Selected: ${item.title}`)}
      />
      <p className="px-1 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        {selected}
      </p>
    </div>
  )
}
