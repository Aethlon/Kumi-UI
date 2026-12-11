import * as React from "react"

import { NetworkGraph, type NetworkEdge, type NetworkNode } from "@kumi/ui/network-graph"

const nodes: NetworkNode[] = [
  { id: "web", label: "Web app", x: 14, y: 16, group: "Edge", tone: "sky" },
  { id: "mobile", label: "Mobile", x: 14, y: 46, group: "Edge", tone: "sky" },
  { id: "api", label: "API gateway", x: 42, y: 30, group: "Edge", tone: "brand" },
  { id: "auth", label: "Auth", x: 68, y: 14, group: "Core", tone: "emerald" },
  { id: "billing", label: "Billing", x: 68, y: 48, group: "Core", tone: "amber" },
  { id: "db", label: "Postgres", x: 88, y: 24, group: "Data", tone: "violet" },
  { id: "cache", label: "Cache", x: 86, y: 48, group: "Data", tone: "cyan" },
]

const edges: NetworkEdge[] = [
  { source: "web", target: "api", label: "HTTPS" },
  { source: "mobile", target: "api" },
  { source: "api", target: "auth", label: "JWT" },
  { source: "api", target: "billing" },
  { source: "auth", target: "db" },
  { source: "billing", target: "db" },
  { source: "api", target: "cache", label: "reads" },
]

/* Living preview: walks node selection every 2.6s so connected edges and
   labels highlight in turn. Pauses on hover/focus, hands over permanently
   on the first node interaction, static under reduced motion. */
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

export default function NetworkGraphDemo() {
  const [selectedId, setSelectedId] = React.useState<string>("api")
  const indexRef = React.useRef(nodes.findIndex((node) => node.id === "api"))
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % nodes.length
    setSelectedId(nodes[indexRef.current].id)
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-2xl">
      <NetworkGraph
        nodes={nodes}
        edges={edges}
        selectedId={selectedId}
        onSelectionChange={(id) => {
          loop.handOver()
          setSelectedId(id)
        }}
      />
    </div>
  )
}
