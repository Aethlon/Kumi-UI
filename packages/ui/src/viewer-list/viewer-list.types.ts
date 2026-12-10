import type * as React from "react"

export type ViewerTone =
  | "neutral"
  | "brand"
  | "emerald"
  | "amber"
  | "rose"
  | "sky"
  | "violet"

export interface Viewer {
  name: string
  initials?: string
  src?: string
  tone?: ViewerTone
  /** When they viewed, for example "2m ago" (dotmatrix). */
  viewedAt?: string
}

export interface ViewerListProps extends React.HTMLAttributes<HTMLDivElement> {
  viewers?: Viewer[]
  /** Header title; defaults to "Seen by". */
  title?: string
  /** Total viewer count when the list is a preview of a larger roster. */
  total?: number
  emptyLabel?: string
  /** Maximum rows before a "+N more" footer. */
  max?: number
  children?: React.ReactNode
}
