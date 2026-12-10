import type * as React from "react"

export interface DigestItem {
  /** Stable key for read state. */
  id: string
  /** Item headline. */
  title: React.ReactNode
  /** Dotmatrix meta, e.g. source + time. */
  meta?: React.ReactNode
  /** Category label shown beside the title. */
  category?: string
  /** Starts unread (brand dot + Badge count). Defaults to true. */
  unread?: boolean
}

export interface DigestCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  /** Digest title. Defaults to "Digest". */
  title?: React.ReactNode
  /** Period label, e.g. "Today" or "Week 42". */
  periodLabel?: string
  /** Secondary line under the heading. */
  subtitle?: React.ReactNode
  /** Digest entries. */
  items: DigestItem[]
  /** Empty-state copy when `items` is empty. */
  emptyLabel?: React.ReactNode
  /** Mark-all-read button label. */
  markAllReadLabel?: React.ReactNode
  /** Fired with the item when a row is opened (row becomes read). */
  onItemSelect?: (item: DigestItem) => void
  /** Fired when Mark all read is clicked with the ids it marked. */
  onMarkAllRead?: (ids: string[]) => void
}
