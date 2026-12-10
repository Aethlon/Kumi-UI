import type * as React from "react"

export interface SnippetCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onCopy">{
  title: string
  description?: string
  /** Snippet source, rendered in the dotmatrix face with line numbers. */
  code: string
  language?: string
  tags?: string[]
  /** Insert action. The button renders only when this is set. */
  onInsert?: (code: string) => void
  insertLabel?: string
  onCopy?: (code: string) => void
  /** Controlled favourite (bookmark) state. */
  favorite?: boolean
  defaultFavorite?: boolean
  onFavoriteChange?: (favorite: boolean) => void
  /** Controlled expanded state for long snippets. */
  expanded?: boolean
  defaultExpanded?: boolean
  onExpandedChange?: (expanded: boolean) => void
}
