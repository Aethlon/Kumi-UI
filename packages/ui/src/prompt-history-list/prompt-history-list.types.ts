import type * as React from "react"

export interface PromptHistoryItem {
  id: string
  text: string
  /** Dotmatrix meta such as a timestamp ("08:42") or a run count. */
  meta?: string
  /** Optional source label, e.g. the conversation or agent name. */
  source?: string
}

export interface PromptHistoryListProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "onRemove"> {
  /** Past prompts, most recent first. */
  items?: PromptHistoryItem[]
  /** Heading shown above the rows, with a count when provided. */
  label?: string
  /** Empty-state message when `items` is empty. */
  emptyLabel?: string
  /** Fired when a row is reused (row click or Reuse button). */
  onReuse?: (item: PromptHistoryItem) => void
  /** When provided, each row gets a remove button. */
  onRemove?: (item: PromptHistoryItem) => void
  children?: React.ReactNode
}
