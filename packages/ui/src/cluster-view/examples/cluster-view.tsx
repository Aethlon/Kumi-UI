import { ClusterView } from "@kumi/ui/cluster-view"

import type { ClusterViewCluster } from "../cluster-view.types"

const CLUSTERS: ClusterViewCluster[] = [
  { id: "support", name: "Support", size: 214, centroid: { x: -0.62, y: 0.44 }, tone: "sky", description: "Login failures, resets and account access.", share: 0.57 },
  { id: "billing", name: "Billing", size: 128, centroid: { x: 0.52, y: 0.48 }, tone: "emerald", description: "Invoices, refunds and seat billing questions.", share: 0.34 },
  { id: "product", name: "Product", size: 36, centroid: { x: 0.08, y: -0.42 }, tone: "violet", description: "Roadmap requests and feature ideas.", share: 0.09 },
]

export default function ClusterViewDemo() {
  return (
    <div className="w-full max-w-2xl">
      <ClusterView clusters={CLUSTERS} defaultSelectedId="support" />
    </div>
  )
}
