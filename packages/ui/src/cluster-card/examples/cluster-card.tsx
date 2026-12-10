import { useState } from "react"

import { ClusterCard } from "@kumi/ui/cluster-card"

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
  const [selectedId, setSelectedId] = useState("support")

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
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
