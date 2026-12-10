import type * as React from "react"

export type ClusterTone =
  | "sky"
  | "emerald"
  | "amber"
  | "rose"
  | "violet"
  | "cyan"
  | "orange"
  | "brand"

export interface ClusterCentroid {
  /** Horizontal centroid coordinate, −1 to 1. */
  x: number
  /** Vertical centroid coordinate, −1 to 1. */
  y: number
}

export interface ClusterCardProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onSelect" | "title"
> {
  /** Cluster name. */
  name: string
  /** Number of members in the cluster. */
  size: number
  /** Centroid in −1…1 space, shown in dotmatrix. */
  centroid?: ClusterCentroid
  /** Reactive tone for the icon tile. */
  tone?: ClusterTone
  /** Supporting line under the name. */
  description?: string
  /** Share of the total population, 0–1, shown as a percent. */
  share?: number
  /** Selected ring state (used when `onSelect` is provided). */
  selected?: boolean
  /** When provided the card becomes a keyboard-accessible toggle button. */
  onSelect?: () => void
}
