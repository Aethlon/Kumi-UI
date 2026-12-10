import * as React from "react"

import { MemoryPanelPro } from "@kumi/ui/memory-panel-pro"
import type { MemoryPanelProItem } from "@kumi/ui/memory-panel-pro"

const ITEMS: MemoryPanelProItem[] = [
  {
    id: "m1",
    text: "Operator prefers matte obsidian surfaces and teal for live state only.",
    type: "semantic",
    source: "settings · preferences",
    updated: "2D AGO",
    importance: 92,
    tags: ["preferences", "ui"],
  },
  {
    id: "m2",
    text: "Last run consolidated the settings panels into one shell.",
    type: "episodic",
    source: "run #2048",
    updated: "1H AGO",
    importance: 64,
    tags: ["runs"],
  },
  {
    id: "m3",
    text: "Always run typecheck before reporting a component as done.",
    type: "procedural",
    source: "operator rule",
    updated: "3D AGO",
    importance: 81,
    tags: ["workflow"],
  },
  {
    id: "m4",
    text: "Deployment checks open on the release branch, not main.",
    type: "procedural",
    source: "run #2041",
    updated: "5D AGO",
    importance: 57,
    tags: ["workflow", "release"],
  },
]

export default function MemoryPanelProDemo() {
  const [last, setLast] = React.useState("none")

  return (
    <div className="grid w-full max-w-md gap-3">
      <MemoryPanelPro
        items={ITEMS}
        onSelect={(item) => setLast(`selected ${item.id}`)}
        onForget={(item) => setLast(`forgot ${item.id}`)}
        onUndo={(item) => setLast(`restored ${item.id}`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
