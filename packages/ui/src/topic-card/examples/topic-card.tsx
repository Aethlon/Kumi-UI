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

export default function TopicCardDemo() {
  const [selectedId, setSelectedId] = React.useState<string | null>(TOPICS[0].id)
  const selected = TOPICS.find((topic) => topic.id === selectedId) ?? TOPICS[0]

  return (
    <div className="grid w-full max-w-md gap-3">
      {TOPICS.map((topic) => (
        <TopicCard
          key={topic.id}
          topic={topic}
          selected={topic.id === selectedId}
          onSelect={(next) => setSelectedId(next.id)}
        />
      ))}
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        SELECTED #{selected.id} · {selected.label.toUpperCase()} · {selected.mentions} MENTIONS
      </p>
    </div>
  )
}
