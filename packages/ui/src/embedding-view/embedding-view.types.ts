import type * as React from "react"

export type EmbeddingTone =
  | "sky"
  | "emerald"
  | "amber"
  | "rose"
  | "violet"
  | "cyan"
  | "orange"
  | "brand"

export interface EmbeddingPoint {
  /** Stable point id. */
  id: string
  /** Point label shown in the readout and aria-label. */
  label: string
  /** Horizontal coordinate in embedding space, −1 to 1. */
  x: number
  /** Vertical coordinate in embedding space, −1 to 1. */
  y: number
  /** Cluster name used for legend grouping and readout meta. */
  cluster?: string
  /** Reactive tone for the point fill. */
  tone?: EmbeddingTone
}

export interface EmbeddingViewProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Points plotted in −1…1 space on both axes. */
  points: EmbeddingPoint[]
  /** Panel heading. Defaults to "Embedding space". */
  heading?: string
  /** Horizontal axis label in dotmatrix. */
  xLabel?: string
  /** Vertical axis label in dotmatrix. */
  yLabel?: string
  /** Controlled selected point id. Omit for internal selection. */
  selectedId?: string
  /** Initially selected point id when uncontrolled. */
  defaultSelectedId?: string
  /** Called when a point is clicked. */
  onSelectPoint?: (point: EmbeddingPoint) => void
}
