import type * as React from "react"

export interface RunCompareSide {
  id: string
  label: string
  steps?: number
  tokens?: number
  cost?: number
  durationSeconds?: number
}

export interface RunCompareRow {
  id?: string
  label: string
  left: string
  right: string
  /** Precomputed delta text, e.g. "-12%". Derived when left/right are numeric and omitted. */
  delta?: string
  /** True when a lower right value is better (cost, tokens). */
  invert?: boolean
}

export interface RunCompareProps extends React.HTMLAttributes<HTMLElement> {
  left: RunCompareSide
  right: RunCompareSide
  /** Explicit rows; derived from the side scalars when omitted. */
  rows?: RunCompareRow[]
  title?: string
  subtitle?: string
  initialHighlightDiffs?: boolean
  onHighlightChange?: (highlight: boolean) => void
}
