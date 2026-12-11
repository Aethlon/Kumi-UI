import * as React from "react"

import { ContextWindow } from "@kumi/ui/context-window"
import type { ContextWindowSegment } from "@kumi/ui/context-window"

/* Living preview: segment sizes cycle deterministically and the cell field
   tweens between stages. The loop pauses on hover/focus, hands over
   permanently on the first interaction (legend isolation and Compact
   included), and stays static under prefers-reduced-motion. */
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

const STAGES: ContextWindowSegment[][] = [
  [
    { id: "system", label: "System", tokens: 8000 },
    { id: "files", label: "Files", tokens: 45000 },
    { id: "conversation", label: "Conversation", tokens: 68000 },
    { id: "memory", label: "Memory", tokens: 18000 },
    { id: "tools", label: "Tools", tokens: 36000 },
  ],
  [
    { id: "system", label: "System", tokens: 8000 },
    { id: "files", label: "Files", tokens: 38000 },
    { id: "conversation", label: "Conversation", tokens: 84000 },
    { id: "memory", label: "Memory", tokens: 22000 },
    { id: "tools", label: "Tools", tokens: 28000 },
  ],
  [
    { id: "system", label: "System", tokens: 8000 },
    { id: "files", label: "Files", tokens: 52000 },
    { id: "conversation", label: "Conversation", tokens: 54000 },
    { id: "memory", label: "Memory", tokens: 14000 },
    { id: "tools", label: "Tools", tokens: 42000 },
  ],
]

export default function ContextWindowDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((prev) => (prev + 1) % STAGES.length))

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <ContextWindow
        total={200000}
        segments={STAGES[stage] ?? STAGES[0]}
        onCompact={() => loop.handOver()}
      />
    </div>
  )
}
