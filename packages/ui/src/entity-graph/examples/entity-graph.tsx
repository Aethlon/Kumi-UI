import * as React from "react"

import { EntityGraph } from "@kumi/ui/entity-graph"
import type { EntityGraphEdge, EntityGraphNode } from "@kumi/ui/entity-graph"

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
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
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
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const NODES: EntityGraphNode[] = [
  { id: "atlas", label: "Atlas Agent", type: "product", mentions: 742 },
  { id: "mira", label: "Mira Chen", type: "person", mentions: 156 },
  { id: "kumi", label: "Kumi Studio", type: "organization", mentions: 512 },
  { id: "berlin", label: "Berlin", type: "place", mentions: 388 },
  { id: "launch", label: "Registry launch", type: "event", mentions: 97 },
]

const EDGES: EntityGraphEdge[] = [
  { source: "atlas", target: "kumi", label: "built by" },
  { source: "mira", target: "kumi", label: "works at" },
  { source: "mira", target: "atlas", label: "designs" },
  { source: "atlas", target: "berlin", label: "hosted in" },
  { source: "launch", target: "atlas", label: "ships" },
  { source: "launch", target: "berlin", label: "held in" },
]

export default function EntityGraphDemo() {
  const [selectedId, setSelectedId] = React.useState<string | null>("atlas")
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % NODES.length
    setSelectedId(NODES[indexRef.current].id)
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-2xl">
      <EntityGraph
        nodes={NODES}
        edges={EDGES}
        selectedId={selectedId}
        onSelectNode={(node) => {
          loop.handOver()
          setSelectedId(node.id)
        }}
      />
    </div>
  )
}
