import type * as React from "react"

export type MilestoneStatus = "complete" | "current" | "upcoming" | "missed"

export interface MilestoneItem {
  /** Stable id used for selection. */
  id: string
  /** Milestone name, e.g. "Beta launch". */
  label: string
  /** Optional date or checkpoint label, e.g. "12 Mar". */
  date?: string
  /** Defaults to "upcoming" (or "current" via `currentIndex` on the root). */
  status?: MilestoneStatus
  /** Explicit 0-100 position on the track. Evenly spaced when omitted. */
  position?: number
}

export interface MilestoneBarProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Milestones in chronological order. */
  milestones: MilestoneItem[]
  /** Visible label for the track. */
  label?: string
  /** Index of the in-progress milestone when items carry no `status`. */
  currentIndex?: number
  /** Overall progress 0-100. Derived from complete/current positions when omitted. */
  progress?: number
  /** Controlled selected milestone id. Internal selection otherwise. */
  selectedId?: string
  /** Fired when a diamond is activated. */
  onSelect?: (milestone: MilestoneItem, index: number) => void
}
