import type * as React from "react"

export interface MessageSearchItem {
  id: string
  text: string
  author?: string
  /** Dotmatrix meta such as a timestamp ("08:42") or a short id ("#A013F"). */
  meta?: string
}

export interface MessageSearchProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "onChange" | "defaultValue"> {
  /** Messages to filter. Filtering is a case-insensitive match on text and author. */
  messages?: MessageSearchItem[]
  /** Accessible name for the search field. */
  label?: string
  placeholder?: string
  /** Controlled query. When omitted the component manages its own state. */
  query?: string
  defaultQuery?: string
  onQueryChange?: (query: string) => void
  /** Fired when a result is clicked — jump to that message. */
  onJump?: (message: MessageSearchItem) => void
  /** Message shown when a non-empty query matches nothing. */
  noResultsLabel?: string
  /** Message shown when `messages` is empty. */
  emptyLabel?: string
  children?: React.ReactNode
}
