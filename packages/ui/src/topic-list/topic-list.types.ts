import type * as React from "react"

import type { Topic } from "../topic-card/topic-card.types"

export type TopicSort = "mentions" | "sentiment" | "label"

export interface TopicListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  topics: Topic[]
  title?: string
  sortBy?: TopicSort
  selectedId?: string | null
  defaultSelectedId?: string | null
  onSelect?: (topic: Topic) => void
  emptyLabel?: string
  maxRows?: number
}

export type { Topic }
