import type * as React from "react"

export interface ConversationSearchItem {
  id: string
  title: string
  /** Latest-message preview shown under the title. */
  preview?: string
  /** Dotmatrix meta such as a timestamp ("08:42") or a day label ("TUE"). */
  meta?: string
  /** Unread count; renders a badge when greater than zero. */
  unread?: number
}

export interface ConversationSearchProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "onChange" | "defaultValue"> {
  /** Conversations to filter, matched on title and preview. */
  conversations?: ConversationSearchItem[]
  /** Accessible name for the search field. */
  label?: string
  placeholder?: string
  /** Controlled query. When omitted the component manages its own state. */
  query?: string
  defaultQuery?: string
  onQueryChange?: (query: string) => void
  /** Fired when a result is clicked — open that conversation. */
  onSelect?: (conversation: ConversationSearchItem) => void
  /** Message shown when a non-empty query matches nothing. */
  noResultsLabel?: string
  /** Message shown when `conversations` is empty. */
  emptyLabel?: string
  children?: React.ReactNode
}
