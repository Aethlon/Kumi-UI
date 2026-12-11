import * as React from "react"

import { ContextCompaction } from "@kumi/ui/context-compaction"
import type { ContextCompactionSegment } from "@kumi/ui/context-compaction"

/* Living preview: segment sizes grow and shrink deterministically and the
   bar tweens between stages. The loop pauses on hover/focus, hands over
   permanently on the first interaction (Compact included), and stays
   static under prefers-reduced-motion. */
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

const STAGES: ContextCompactionSegment[][] = [
  [
    { label: "System", tokens: 8000 },
    { label: "Files", tokens: 36000 },
    { label: "Conversation", tokens: 68000 },
    { label: "Older turns", tokens: 34000 },
    { label: "Memory", tokens: 18000 },
    { label: "Tools", tokens: 36000 },
  ],
  [
    { label: "System", tokens: 8000 },
    { label: "Files", tokens: 42000 },
    { label: "Conversation", tokens: 84000 },
    { label: "Older turns", tokens: 41000 },
    { label: "Memory", tokens: 20000 },
    { label: "Tools", tokens: 30000 },
  ],
  [
    { label: "System", tokens: 8000 },
    { label: "Files", tokens: 31000 },
    { label: "Conversation", tokens: 52000 },
    { label: "Older turns", tokens: 26000 },
    { label: "Memory", tokens: 16000 },
    { label: "Tools", tokens: 39000 },
  ],
]

export default function ContextCompactionDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((prev) => (prev + 1) % STAGES.length))

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <ContextCompaction
        limit={200000}
        compactableLabels={["Conversation", "Older turns"]}
        segments={STAGES[stage] ?? STAGES[0]}
        onCompact={() => loop.handOver()}
      />
    </div>
  )
}
