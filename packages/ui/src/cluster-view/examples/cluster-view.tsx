import * as React from "react"

import { ClusterView } from "@kumi/ui/cluster-view"

import type { ClusterViewCluster } from "../cluster-view.types"

/* Living preview: selection cycles on a calm beat, pauses on hover/focus,
   hands over permanently on the first interaction, and stays static under
   prefers-reduced-motion. */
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

const CLUSTERS: ClusterViewCluster[] = [
  { id: "support", name: "Support", size: 214, centroid: { x: -0.62, y: 0.44 }, tone: "sky", description: "Login failures, resets and account access.", share: 0.57 },
  { id: "billing", name: "Billing", size: 128, centroid: { x: 0.52, y: 0.48 }, tone: "emerald", description: "Invoices and refunds.", share: 0.34 },
  { id: "product", name: "Product", size: 36, centroid: { x: 0.08, y: -0.42 }, tone: "violet", description: "Roadmap requests and feature ideas.", share: 0.09 },
]

export default function ClusterViewDemo() {
  const [selectedId, setSelectedId] = React.useState<string>("support")
  const loop = useLivingLoop(() =>
    setSelectedId((prev) => {
      const index = CLUSTERS.findIndex((cluster) => cluster.id === prev)
      return CLUSTERS[(index + 1) % CLUSTERS.length].id
    }),
  )

  return (
    <div {...loop.loopProps} className="w-full max-w-2xl">
      <ClusterView
        clusters={CLUSTERS}
        selectedId={selectedId}
        onSelectCluster={(cluster) => setSelectedId(cluster.id)}
      />
    </div>
  )
}
