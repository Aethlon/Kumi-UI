import type * as React from "react"

export type ListViewTone = "sky" | "emerald" | "amber" | "rose" | "violet" | "cyan" | "orange" | "brand" | "muted"

export interface ListViewItem {
  id: string
  title: string
  description?: string
  /** Secondary dotmatrix telemetry under the value, e.g. "#L204". */
  meta?: string
  /** Right-aligned dotmatrix value, e.g. "84%" or "12.4k". */
  value?: string
  tone?: ListViewTone
  status?: string
  /** Custom leading node (avatar, icon). Falls back to initials or a tone dot. */
  leading?: React.ReactNode
  /** Two-letter initials used when `leading` is absent. */
  initials?: string
}

export interface ListViewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items?: ListViewItem[]
  selectedId?: string
  onSelect?: (id: string, item: ListViewItem) => void
  emptyTitle?: string
  emptyDescription?: string
  children?: React.ReactNode
}
