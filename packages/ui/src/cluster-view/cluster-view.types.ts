import type * as React from "react"

import type { ClusterCentroid, ClusterTone } from "../cluster-card/cluster-card.types"

export interface ClusterViewCluster {
  /** Stable cluster id. */
  id: string
  /** Cluster name shown on its card. */
  name: string
  /** Member count. */
  size: number
  /** Centroid in −1…1 space; drives the map position. */
  centroid: ClusterCentroid
  /** Reactive tone for the card tile and map dots. */
  tone?: ClusterTone
  /** Supporting line on the card. */
  description?: string
  /** Population share 0–1. */
  share?: number
}

export interface ClusterViewProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onSelect" | "title"
> {
  /** Clusters in display order. */
  clusters: ClusterViewCluster[]
  /** Panel heading. Defaults to "Clusters". */
  heading?: string
  /** Controlled selected cluster id. Omit for internal selection. */
  selectedId?: string
  /** Initially selected cluster when uncontrolled. */
  defaultSelectedId?: string
  /** Called when a cluster card is selected. */
  onSelectCluster?: (cluster: ClusterViewCluster) => void
  /** Message shown when `clusters` is empty. */
  emptyMessage?: string
}
