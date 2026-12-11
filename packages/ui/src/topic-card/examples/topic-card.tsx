import * as React from "react"

import { TopicCard } from "@kumi/ui/topic-card"
import type { Topic } from "@kumi/ui/topic-card"

const TOPICS: Topic[] = [
  {
    id: "A013F",
    label: "Matte obsidian surfaces",
    mentions: 1284,
    size: 92,
    sentiment: 0.42,
    trend: "up",
    description: "Design thread praising the flat ash-black cards and hairline rings.",
  },
  {
    id: "B7721",
    label: "Deploy latency",
    mentions: 640,
    size: 46,
    sentiment: -0.31,
    trend: "down",
    description: "Complaints about slow first deploy after the registry rebuild.",
  },
  {
    id: "C2048",
    label: "Keyboard motion",
    mentions: 318,
    size: 23,
    sentiment: 0.08,
    trend: "flat",
  },
]

const LOOP_MS = 2600

/* Living demo loop: cycles the selected topic every 2.6s. Hover/focus
   pauses it, any user interaction hands over for good, and reduced motion
   never starts it (the initial selection is already representative). */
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

export default function TopicCardDemo() {
  const [selectedId, setSelectedId] = React.useState<string | null>(TOPICS[0].id)
  const { handOver, pauseProps } = useLivingLoop(() => {
    setSelectedId((current) => {
      const index = TOPICS.findIndex((topic) => topic.id === current)
      return TOPICS[(index + 1) % TOPICS.length].id
    })
  })
  const selected = TOPICS.find((topic) => topic.id === selectedId) ?? TOPICS[0]

  return (
    <div className="grid w-full max-w-md gap-3" {...pauseProps}>
      {TOPICS.map((topic) => (
        <TopicCard
          key={topic.id}
          topic={topic}
          selected={topic.id === selectedId}
          onSelect={(next) => {
            handOver()
            setSelectedId(next.id)
          }}
        />
      ))}
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        SELECTED #{selected.id} · {selected.label.toUpperCase()} · {selected.mentions} MENTIONS
      </p>
    </div>
  )
}
