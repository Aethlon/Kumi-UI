import * as React from "react"

import { EmbeddingView } from "@kumi/ui/embedding-view"

import type { EmbeddingPoint } from "../embedding-view.types"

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
  const [selectedId, setSelectedId] = React.useState<string | undefined>("p5")
  const indexRef = React.useRef(4)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % POINTS.length
    setSelectedId(POINTS[indexRef.current].id)
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-lg">
      <EmbeddingView
        points={POINTS}
        selectedId={selectedId}
        onSelectPoint={(point) => {
          loop.handOver()
          setSelectedId(point.id)
        }}
      />
    </div>
  )
}
