import type * as React from "react"

export type SmartCardState = "suggested" | "applied" | "dismissed"

export interface SmartCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  /** Short heading for the suggestion. */
  title: string
  /** The insight body copy. */
  insight: string
  /** Confidence in the suggestion, from 0 to 1. Shown as a dotmatrix percent plus meter. */
  confidence?: number
  /** Dotmatrix caption rendered under the meter, for example an ID and age. */
  meta?: string
  /** Controlled state. Leave unset for internal state. */
  state?: SmartCardState
  /** Initial state when uncontrolled. */
  defaultState?: SmartCardState
  onApply?: () => void
  onDismiss?: () => void
  onUndo?: () => void
  applyLabel?: string
  dismissLabel?: string
  children?: React.ReactNode
}
