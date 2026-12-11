import * as React from "react"

import { KnowledgeGraph } from "@kumi/ui/knowledge-graph"
import type { KnowledgeEdge, KnowledgeNode } from "@kumi/ui/knowledge-graph"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const NODES: KnowledgeNode[] = [
  { id: "atlas", label: "Atlas Agent", kind: "product" },
  { id: "mira", label: "Mira Chen", kind: "person" },
  { id: "kumi", label: "Kumi Studio", kind: "org" },
  { id: "berlin", label: "Berlin", kind: "place" },
  { id: "matte", label: "Matte surfaces", kind: "concept" },
]

const EDGES: KnowledgeEdge[] = [
  { source: "atlas", target: "kumi", label: "built by" },
  { source: "mira", target: "kumi", label: "works at" },
  { source: "mira", target: "atlas", label: "designs" },
  { source: "atlas", target: "berlin", label: "hosted in" },
  { source: "matte", target: "atlas", label: "defines" },
]

export default function KnowledgeGraphDemo() {
  const [selectedId, setSelectedId] = React.useState<string | null>("atlas")
  const loop = useLivingLoop(() => {
    const index = NODES.findIndex((node) => node.id === selectedId)
    setSelectedId(NODES[(index + 1) % NODES.length]?.id ?? null)
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <KnowledgeGraph
        nodes={NODES}
        edges={EDGES}
        selectedId={selectedId}
        onSelectNode={(node) => setSelectedId(node.id)}
      />
    </div>
  )
}
