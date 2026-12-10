import * as React from "react"

import { MemoryList } from "@kumi/ui/memory-list"
import type { MemoryListItem } from "@kumi/ui/memory-list"

const ITEMS: MemoryListItem[] = [
  {
    id: "a",
    text: "Operator prefers matte obsidian surfaces, teal only for live state.",
    kind: "semantic",
    importance: 92,
    source: "settings · preferences",
    updated: "2D AGO",
    timestamp: 300,
  },
  {
    id: "b",
    text: "The release branch consolidated settings into one shell.",
    kind: "episodic",
    importance: 64,
    source: "run #2048",
    updated: "1H AGO",
    timestamp: 900,
  },
  {
    id: "c",
    text: "Old onboarding copy mentioned a legacy dashboard.",
    kind: "episodic",
    importance: 18,
    source: "run #1977",
    updated: "30D AGO",
    timestamp: 50,
  },
]

export default function MemoryListDemo() {
  const [last, setLast] = React.useState("none")

  return (
    <div className="grid w-full max-w-md gap-3">
      <MemoryList
        items={ITEMS}
        defaultSelectedId="a"
        onSelect={(item) => setLast(item.id)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST EXPANDED / {last.toUpperCase()}
      </p>
    </div>
  )
}
