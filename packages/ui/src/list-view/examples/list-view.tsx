import * as React from "react"

import { ListView, type ListViewItem } from "@kumi/ui/list-view"
import { Button } from "@kumi/ui/button"

const ITEMS: ListViewItem[] = [
  { id: "l1", title: "Nightly ingest", description: "Warehouse sync finished", value: "100%", meta: "#L101", tone: "emerald", status: "Done" },
  { id: "l2", title: "Embedding backfill", description: "Chunk worker pool", value: "62%", meta: "#L118", tone: "sky", status: "Running" },
  { id: "l3", title: "Weekly digest", initials: "JK", value: "09:30", meta: "#L124", tone: "muted" },
  { id: "l4", title: "Quota check", description: "Project ap-south", value: "84%", meta: "#L131", tone: "amber", status: "Watch" },
]

type Density = "compact" | "default" | "spacious"

export function ListViewExample() {
  const [density, setDensity] = React.useState<Density>("default")
  const [selectedId, setSelectedId] = React.useState<string | undefined>("l2")
  const selected = ITEMS.find((item) => item.id === selectedId)
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Row density">
        {(["compact", "default", "spacious"] as const).map((option) => (
          <Button
            key={option}
            type="button"
            variant={density === option ? "secondary" : "ghost"}
            size="sm"
            aria-pressed={density === option}
            onClick={() => setDensity(option)}
          >
            {option}
          </Button>
        ))}
      </div>
      <ListView items={ITEMS} density={density} selectedId={selectedId} onSelect={(id) => setSelectedId(id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {density.toUpperCase()} / SELECTED {selected ? selected.title.toUpperCase() : "NONE"}
      </p>
    </div>
  )
}

export default ListViewExample
