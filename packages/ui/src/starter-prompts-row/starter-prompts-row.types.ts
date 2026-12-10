import type * as React from "react"

export interface StarterPromptItem {
  id: string
  title: string
  description?: string
  /** Optional dotmatrix meta, e.g. a category or token estimate. */
  meta?: string
}

export interface StarterPromptsRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Starter prompts shown in an empty conversation. */
  prompts?: StarterPromptItem[]
  /** Visible heading above the cards. */
  label?: string
  /** Empty-state message when `prompts` is empty. */
  emptyLabel?: string
  onSelect?: (prompt: StarterPromptItem) => void
  children?: React.ReactNode
}
