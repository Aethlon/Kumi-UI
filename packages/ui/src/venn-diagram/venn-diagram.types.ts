import type * as React from "react"

export interface VennSet {
  label: string
  value: number
  /** CSS color for this set, e.g. "var(--chart-2)". Falls back to the chart palette. */
  color?: string
}

export interface VennDiagramProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Two or three sets. Extra sets are ignored. */
  sets: VennSet[]
  /** Pairwise overlap count. Defaults to 30% of the smallest set. */
  overlap?: number
  /** Centre overlap for three sets. Defaults to 35% of the pairwise overlap. */
  allOverlap?: number
  title?: string
  ariaLabel?: string
  /** Controlled highlighted set index, or null for none. Pair with onHighlightedChange. */
  highlightedIndex?: number | null
  /** Initial highlighted set when uncontrolled. Defaults to none. */
  defaultHighlightedIndex?: number | null
  /** Called on hover, focus, press and keyboard toggle of a set. */
  onHighlightedChange?: (index: number | null) => void
  showLegend?: boolean
  formatValue?: (value: number) => string
  children?: React.ReactNode
}
