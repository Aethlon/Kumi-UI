import * as React from "react"

import { TopicList } from "@kumi/ui/topic-list"
import type { Topic, TopicSort } from "@kumi/ui/topic-list"

const TOPICS: Topic[] = [
  { id: "A013F", label: "Matte obsidian surfaces", mentions: 1284, size: 92, sentiment: 0.42, trend: "up" },
  { id: "B7721", label: "Deploy latency", mentions: 640, size: 46, sentiment: -0.31, trend: "down" },
  { id: "C2048", label: "Keyboard motion", mentions: 318, size: 23, sentiment: 0.08, trend: "flat" },
  { id: "D0092", label: "Registry rebuild", mentions: 905, size: 65, sentiment: -0.12, trend: "up" },
]

const LOOP_MS = 2600

/* Living demo loop: cycles sort order and selection every 2.6s. Hover/focus
   pauses it, any user interaction hands over for good, and reduced motion
   never starts it (the initial ranking is already representative). */
function useLivingLoop(tick: () => void, intervalMs = LOOP_MS) {
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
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
    if (engaged || paused || reduced) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, reduced, intervalMs])

  return {
    handOver: () => setEngaged(true),
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDownCapture: () => setEngaged(true),
    },
  }
}

const STEPS: { sortBy: TopicSort; selectedId: string }[] = [
  { sortBy: "mentions", selectedId: "A013F" },
  { sortBy: "sentiment", selectedId: "B7721" },
  { sortBy: "label", selectedId: "C2048" },
]

export default function TopicListDemo() {
  const [step, setStep] = React.useState(0)
  const [overrideId, setOverrideId] = React.useState<string | null>(null)
  const { handOver, pauseProps } = useLivingLoop(() => {
    setStep((value) => (value + 1) % STEPS.length)
    setOverrideId(null)
  })
  const current = STEPS[step]
  const activeId = overrideId ?? current.selectedId

  return (
    <div className="grid w-full max-w-md gap-3" {...pauseProps}>
      <TopicList
        topics={TOPICS}
        sortBy={current.sortBy}
        selectedId={activeId}
        onSelect={(topic) => {
          handOver()
          setOverrideId(topic.id)
        }}
      />
    </div>
  )
}
