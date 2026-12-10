import type * as React from "react"

export type SmartPanelState = "suggested" | "applied" | "dismissed"

export interface SmartPanelProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  /** Panel heading. */
  title: string
  /** Main insight paragraph. */
  insight: string
  /** Key points rendered as a checklist under the insight. */
  points?: string[]
  /** Confidence in the insight, from 0 to 1. */
  confidence?: number
  /** Dotmatrix caption in the header, for example a run ID. */
  meta?: string
  /** Controlled applied/dismissed state. Leave unset for internal state. */
  state?: SmartPanelState
  defaultState?: SmartPanelState
  /** Controlled expanded state for the body. Leave unset for internal state. */
  expanded?: boolean
  defaultExpanded?: boolean
  onExpandedChange?: (expanded: boolean) => void
  onApply?: () => void
  onDismiss?: () => void
  onUndo?: () => void
  applyLabel?: string
  dismissLabel?: string
  children?: React.ReactNode
}
