import type * as React from "react"

export interface Topic {
  id: string
  label: string
  /** Mention volume in the window, shown as a count and a relative bar. */
  mentions: number
  /** Relative size 0–100 against the largest topic in the set. */
  size?: number
  /** Sentiment in [-1, 1]. >= 0.15 positive, <= -0.15 negative, else neutral. */
  sentiment?: number
  trend?: "up" | "down" | "flat"
  description?: string
}

export interface TopicCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  topic: Topic
  selected?: boolean
  onSelect?: (topic: Topic) => void
}
