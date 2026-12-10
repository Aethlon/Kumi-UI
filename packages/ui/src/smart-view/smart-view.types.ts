import type * as React from "react"

export type SmartViewTone = "sky" | "emerald" | "amber" | "rose" | "violet" | "brand"

export interface SmartViewHighlight {
  id: string
  title: string
  detail?: string
  tone?: SmartViewTone
}

export interface SmartViewProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  /** View heading. */
  title: string
  /** Summary paragraph. */
  summary: string
  highlights: SmartViewHighlight[]
  /** Dotmatrix caption in the header, for example a source count. */
  meta?: string
  /** Confidence in the summary, from 0 to 1. */
  confidence?: number
  /** Controlled selected highlight id. Leave unset for internal state. */
  selectedId?: string
  defaultSelectedId?: string
  onHighlightSelect?: (highlight: SmartViewHighlight) => void
  children?: React.ReactNode
}
