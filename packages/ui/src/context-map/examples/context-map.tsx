import * as React from "react"

import { ContextMap } from "@kumi/ui/context-map"
import type { ContextMapTile } from "@kumi/ui/context-map"

/* Living preview: tile sizes cycle deterministically and tween between
   stages. The loop pauses on hover/focus, hands over permanently on the
   first interaction (Compact old turns included), and stays static under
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

const STAGES: ContextMapTile[][] = [
  [
    { label: "Conversation", tokens: 52000, pct: 40 },
    { label: "System prompt", tokens: 12000, pct: 9 },
    { label: "Files", tokens: 34000, pct: 26 },
    { label: "Tool results", tokens: 18000, pct: 14 },
    { label: "Memory", tokens: 14000, pct: 11 },
  ],
  [
    { label: "Conversation", tokens: 66000, pct: 48 },
    { label: "System prompt", tokens: 12000, pct: 9 },
    { label: "Files", tokens: 28000, pct: 21 },
    { label: "Tool results", tokens: 15000, pct: 11 },
    { label: "Memory", tokens: 19000, pct: 14 },
  ],
  [
    { label: "Conversation", tokens: 42000, pct: 33 },
    { label: "System prompt", tokens: 12000, pct: 10 },
    { label: "Files", tokens: 41000, pct: 32 },
    { label: "Tool results", tokens: 21000, pct: 16 },
    { label: "Memory", tokens: 11000, pct: 9 },
  ],
]

export default function ContextMapDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((prev) => (prev + 1) % STAGES.length))

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <ContextMap limit={180000} tiles={STAGES[stage] ?? STAGES[0]} onCompact={() => loop.handOver()} />
    </div>
  )
}
