import { EmbeddingView } from "@kumi/ui/embedding-view"

import type { EmbeddingPoint } from "../embedding-view.types"

const POINTS: EmbeddingPoint[] = [
  { id: "p1", label: "Password reset flow", x: -0.62, y: 0.44, cluster: "Support", tone: "sky" },
  { id: "p2", label: "SSO login failures", x: -0.48, y: 0.31, cluster: "Support", tone: "sky" },
  { id: "p3", label: "Charging twice", x: -0.71, y: 0.28, cluster: "Support", tone: "sky" },
  { id: "p4", label: "Refund timing", x: -0.39, y: 0.52, cluster: "Support", tone: "sky" },
  { id: "p5", label: "Invoice reconciliation", x: 0.52, y: 0.48, cluster: "Billing", tone: "emerald" },
  { id: "p6", label: "Seat overages", x: 0.66, y: 0.33, cluster: "Billing", tone: "emerald" },
  { id: "p7", label: "Tax export formats", x: 0.41, y: 0.61, cluster: "Billing", tone: "emerald" },
  { id: "p8", label: "Roadmap requests", x: 0.08, y: -0.42, cluster: "Product", tone: "violet" },
  { id: "p9", label: "Dashboard widgets", x: -0.12, y: -0.58, cluster: "Product", tone: "violet" },
  { id: "p10", label: "Mobile offline mode", x: 0.24, y: -0.33, cluster: "Product", tone: "violet" },
]

export default function EmbeddingViewDemo() {
  return (
    <div className="w-full max-w-lg">
      <EmbeddingView points={POINTS} />
    </div>
  )
}
