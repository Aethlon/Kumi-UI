import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SubagentList, type SubagentListItem } from "@kumi/ui/subagent-list"

const ITEMS: SubagentListItem[] = [
  { id: "builder", name: "Builder", task: "Rewrite the settings panels", status: "running", progress: 62, runId: "A101" },
  { id: "reviewer", name: "Reviewer", task: "Verify keyboard traversal", status: "waiting", runId: "A102" },
  { id: "scribe", name: "Scribe", task: "Document the new controls", status: "done", progress: 100, runId: "A099" },
]

export default function SubagentListExample() {
  const [selectedId, setSelectedId] = React.useState("builder")
  const [showEmpty, setShowEmpty] = React.useState(false)
  const selected = ITEMS.find((item) => item.id === selectedId)

  return (
    <div className="flex w-full flex-col gap-3">
      <SubagentList items={showEmpty ? [] : ITEMS} selectedId={selectedId} onSelect={(item) => setSelectedId(item.id)} />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="secondary" size="sm" onClick={() => setShowEmpty((value) => !value)}>
          {showEmpty ? "Show subagents" : "Show empty state"}
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          SELECTED / {selected ? selected.name.toUpperCase() : "NONE"}
        </p>
      </div>
    </div>
  )
}
