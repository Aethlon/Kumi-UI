import * as React from "react"

import { cn } from "@kumi/utils"

import { TopicCard } from "../topic-card/topic-card"
import type { Topic } from "../topic-card/topic-card.types"
import type { TopicListProps, TopicSort } from "./topic-list.types"
import { topicListVariants, type TopicListVariantProps } from "./topic-list.variants"

function sortTopics(topics: Topic[], sortBy: TopicSort): Topic[] {
  const next = [...topics]
  if (sortBy === "sentiment") {
    next.sort((a, b) => (b.sentiment ?? 0) - (a.sentiment ?? 0))
  } else if (sortBy === "label") {
    next.sort((a, b) => a.label.localeCompare(b.label))
  } else {
    next.sort((a, b) => b.mentions - a.mentions)
  }
  return next
}

/*
 * TopicList — ranked topics, heaviest first by default. Selection is
 * controlled when selectedId is passed, otherwise the list tracks its own
 * selection so it works standalone in a demo panel.
 */
function TopicList({
  topics,
  title = "Topics",
  sortBy = "mentions",
  selectedId,
  defaultSelectedId = null,
  onSelect,
  emptyLabel = "No topics in this window.",
  maxRows,
  variant,
  size,
  className,
  ...props
}: TopicListProps & TopicListVariantProps) {
  const [internalId, setInternalId] = React.useState<string | null>(defaultSelectedId)
  const activeId = selectedId !== undefined ? selectedId : internalId

  const ranked = React.useMemo(() => sortTopics(topics, sortBy), [topics, sortBy])
  const visible = maxRows ? ranked.slice(0, maxRows) : ranked
  const totalMentions = topics.reduce((sum, topic) => sum + topic.mentions, 0)

  function handleSelect(topic: Topic) {
    if (selectedId === undefined) setInternalId(topic.id)
    onSelect?.(topic)
  }

  return (
    <div
      data-slot="topic-list"
      className={cn(topicListVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {topics.length} TOPICS · {totalMentions.toLocaleString()} MENTIONS
        </p>
      </div>

      {visible.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">{emptyLabel}</p>
      ) : (
        <ol key={sortBy} className="s02-list-in grid gap-2">
          {visible.map((topic, index) => (
            <li key={topic.id} className="flex items-start gap-2">
              <span
                aria-hidden
                className="mt-3 w-6 shrink-0 text-center font-dotmatrix text-xs text-muted-foreground tabular-nums"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <TopicCard
                  topic={topic}
                  size="sm"
                  selected={topic.id === activeId}
                  onSelect={handleSelect}
                />
              </div>
            </li>
          ))}
        </ol>
      )}

      {maxRows && ranked.length > maxRows ? (
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          +{ranked.length - maxRows} MORE TOPICS
        </p>
      ) : null}
    </div>
  )
}

export { TopicList }
