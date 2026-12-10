import type * as React from "react"

export interface PromptLibraryItem {
  id: string
  label: string
  description?: string
  /** Category tag shown as dotmatrix meta, e.g. "WRITING". */
  category?: string
}

export interface PromptLibraryRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Library prompts shown in the strip. */
  items?: PromptLibraryItem[]
  /** Heading above the strip. */
  label?: string
  onSelect?: (item: PromptLibraryItem) => void
  children?: React.ReactNode
}
