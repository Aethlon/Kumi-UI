import * as React from "react"

import { ClusterCard } from "@kumi/ui/cluster-card"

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

const CLUSTERS = [
  {
    id: "billing",
    name: "Billing",
    size: 128,
    centroid: { x: 0.52, y: 0.48 },
    tone: "emerald" as const,
    description: "Invoices, refunds and seat billing questions.",
    share: 0.34,
  },
  {
    id: "support",
    name: "Support",
    size: 214,
    centroid: { x: -0.62, y: 0.44 },
    tone: "sky" as const,
    description: "Login failures, resets and account access.",
    share: 0.57,
  },
  {
    id: "product",
    name: "Product",
    size: 36,
    centroid: { x: 0.08, y: -0.42 },
    tone: "violet" as const,
    description: "Roadmap requests and feature ideas.",
    share: 0.09,
  },
]

export default function ClusterCardDemo() {
  const [selectedId, setSelectedId] = React.useState("support")
  const loop = useLivingLoop(() =>
    setSelectedId((prev) => {
      const index = CLUSTERS.findIndex((cluster) => cluster.id === prev)
      return CLUSTERS[(index + 1) % CLUSTERS.length].id
    }),
  )

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-2">
      {CLUSTERS.map((cluster) => (
        <ClusterCard
          key={cluster.id}
          name={cluster.name}
          size={cluster.size}
          centroid={cluster.centroid}
          tone={cluster.tone}
          description={cluster.description}
          share={cluster.share}
          selected={selectedId === cluster.id}
          onSelect={() => setSelectedId(cluster.id)}
        />
      ))}
    </div>
  )
}
