import type * as React from "react"

export interface SavedPromptItem {
  id: string
  text: string
  /** Optional note shown under the prompt text. */
  note?: string
  /** Optional dotmatrix meta, e.g. a category or save date. */
  meta?: string
}

export interface SavedPromptsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "onRemove"> {
  /** Prompts the user has saved for reuse. */
  items?: SavedPromptItem[]
  /** Heading shown above the rows. */
  label?: string
  /** Empty-state message when `items` is empty. */
  emptyLabel?: string
  /** Fired when a saved prompt is used (row click). */
  onUse?: (item: SavedPromptItem) => void
  /** When provided, each row gets a remove button. */
  onRemove?: (item: SavedPromptItem) => void
  children?: React.ReactNode
}
