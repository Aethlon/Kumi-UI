import type * as React from "react"

export type PhaseStatus = "complete" | "current" | "upcoming"

export interface PhaseItem {
  /** Stable id used for selection. */
  id: string
  /** Phase name, e.g. "Design". */
  label: string
  /** Completion 0-100. Defaults to 100 for complete, 0 for upcoming, 50 for current. */
  progress?: number
  /** Defaults from `currentIndex` on the root when omitted. */
  status?: PhaseStatus
  /** Optional supporting line shown in the detail panel. */
  detail?: string
}

export interface PhaseBarProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Phases in order. */
  phases: PhaseItem[]
  /** Visible label for the bar. */
  label?: string
  /** Index of the active phase when items carry no `status`. */
  currentIndex?: number
  /** Controlled selected phase id; defaults to the current phase. */
  selectedId?: string
  /** Fired when a segment is activated. */
  onSelect?: (phase: PhaseItem, index: number) => void
}
