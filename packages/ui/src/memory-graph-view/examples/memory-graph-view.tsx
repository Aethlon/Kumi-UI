import * as React from "react"

import { MemoryGraphView } from "@kumi/ui/memory-graph-view"
import type {
  MemoryGraphViewEdge,
  MemoryGraphViewNode,
} from "@kumi/ui/memory-graph-view"

const NODES: MemoryGraphViewNode[] = [
  { id: "kumi", label: "Kumi UI", kind: "entity", connections: 6, detail: "The component library this graph is drawn from." },
  { id: "matte", label: "Matte surfaces", kind: "concept", connections: 4, detail: "Obsidian matte tokens, no glassmorphism." },
  { id: "docs", label: "Docs", kind: "source", connections: 3, detail: "Product documentation source." },
  { id: "run2048", label: "Run #2048", kind: "memory", connections: 2, detail: "Consolidated the settings panels." },
  { id: "tokens", label: "Tokens", kind: "concept", connections: 5, detail: "Semantic token layers under the UI." },
  { id: "release", label: "Release", kind: "entity", connections: 2 },
]

const EDGES: MemoryGraphViewEdge[] = [
  { from: "kumi", to: "matte" },
  { from: "kumi", to: "tokens" },
  { from: "kumi", to: "docs" },
  { from: "kumi", to: "run2048" },
  { from: "tokens", to: "matte" },
  { from: "docs", to: "release" },
  { from: "run2048", to: "release" },
]

export default function MemoryGraphViewDemo() {
  const [last, setLast] = React.useState("none")

  return (
    <div className="grid w-full max-w-xl gap-3">
      <MemoryGraphView
        nodes={NODES}
        edges={EDGES}
        onNodeSelect={(node) => setLast(node.id)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED NODE / {last.toUpperCase()}
      </p>
    </div>
  )
}
