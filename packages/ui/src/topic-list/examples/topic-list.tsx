import * as React from "react"

import { Button } from "@kumi/ui/button"
import { TopicList } from "@kumi/ui/topic-list"
import type { Topic, TopicSort } from "@kumi/ui/topic-list"

const TOPICS: Topic[] = [
  { id: "A013F", label: "Matte obsidian surfaces", mentions: 1284, size: 92, sentiment: 0.42, trend: "up" },
  { id: "B7721", label: "Deploy latency", mentions: 640, size: 46, sentiment: -0.31, trend: "down" },
  { id: "C2048", label: "Keyboard motion", mentions: 318, size: 23, sentiment: 0.08, trend: "flat" },
  { id: "D0092", label: "Registry rebuild", mentions: 905, size: 65, sentiment: -0.12, trend: "up" },
]

const SORTS: { value: TopicSort; label: string }[] = [
  { value: "mentions", label: "Mentions" },
  { value: "sentiment", label: "Sentiment" },
  { value: "label", label: "A–Z" },
]

export default function TopicListDemo() {
  const [sortBy, setSortBy] = React.useState<TopicSort>("mentions")
  const [selectedId, setSelectedId] = React.useState<string | null>("A013F")

  return (
    <div className="grid w-full max-w-md gap-3">
      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Sort topics">
        {SORTS.map((option) => (
          <Button
            key={option.value}
            type="button"
            size="sm"
            variant={sortBy === option.value ? "secondary" : "ghost"}
            aria-pressed={sortBy === option.value}
            onClick={() => setSortBy(option.value)}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <TopicList
        topics={TOPICS}
        sortBy={sortBy}
        selectedId={selectedId}
        onSelect={(topic) => setSelectedId(topic.id)}
      />
    </div>
  )
}
