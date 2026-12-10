import type * as React from "react"

export type ContextBreakdownTone =
  | "brand"
  | "sky"
  | "emerald"
  | "amber"
  | "violet"
  | "cyan"
  | "orange"
  | "muted"

export interface ContextBreakdownSegment {
  id: string
  label: string
  tokens: number
  tone?: ContextBreakdownTone
  detail?: string
}

export interface ContextBreakdownProps extends React.HTMLAttributes<HTMLDivElement> {
  segments: ContextBreakdownSegment[]
  title?: string
  /** Window size used for the "used / full" readout. Defaults to the segment total. */
  maxTokens?: number
  defaultSelectedId?: string
  selectedId?: string
  onSegmentSelect?: (segment: ContextBreakdownSegment) => void
}
