import * as React from "react"

import { MemoryGraphView } from "@kumi/ui/memory-graph-view"
import type {
  MemoryGraphViewEdge,
  MemoryGraphViewNode,
} from "@kumi/ui/memory-graph-view"

/* Living example: autoplay the primary state change, pause on hover/focus,
   hand over permanently on interaction, and stay static under reduced motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step

  React.useEffect(() => {
    if (engaged || paused || typeof window === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, intervalMs])

  return {
    engaged,
    engage: () => setEngaged(true),
    pauseProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
    },
  }
}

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
  const [tick, setTick] = React.useState(0)
  const [selected, setSelected] = React.useState<string | null>(null)
  const [last, setLast] = React.useState("none")
  const loop = useLivingLoop(() => setTick((value) => value + 1))
  const autoId = NODES[tick % NODES.length]!.id
  const activeId = selected ?? autoId

  return (
    <div className="grid w-full max-w-xl gap-3" {...loop.pauseProps}>
      <MemoryGraphView
        nodes={NODES}
        edges={EDGES}
        selectedId={activeId}
        onNodeSelect={(node) => {
          loop.engage()
          setSelected(node.id)
          setLast(node.id)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED NODE / {last.toUpperCase()}
      </p>
    </div>
  )
}
