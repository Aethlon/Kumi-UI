import * as React from "react"
import { HashIcon as Hash } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { ClusterCard } from "../cluster-card/cluster-card"
import {
  clusterViewVariants,
  type ClusterViewVariantProps,
} from "./cluster-view.variants"
import type { ClusterViewProps } from "./cluster-view.types"
import type { ClusterTone } from "../cluster-card/cluster-card.types"

const TONE_FILL: Record<ClusterTone, string> = {
  sky: "var(--rx-sky)",
  emerald: "var(--rx-emerald)",
  amber: "var(--rx-amber)",
  rose: "var(--rx-rose)",
  violet: "var(--rx-violet)",
  cyan: "var(--rx-cyan)",
  orange: "var(--rx-orange)",
  brand: "var(--brand)",
}

/* Deterministic member offsets (viewBox units) around each centroid. */
const MEMBER_OFFSETS: Array<[number, number]> = [
  [0, 0],
  [4, 2],
  [-4, 3],
  [3, -3],
  [-3, -2],
  [6, -1],
  [-6, -1],
  [2, 5],
  [-2, -5],
]

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function formatCoord(value: number) {
  return `${value >= 0 ? "+" : "−"}${Math.abs(value).toFixed(2)}`
}

function ClusterView({
  className,
  variant,
  size,
  clusters,
  heading = "Clusters",
  selectedId,
  defaultSelectedId,
  onSelectCluster,
  emptyMessage = "No clusters to show.",
  ...props
}: ClusterViewProps & ClusterViewVariantProps) {
  const [internalSelectedId, setInternalSelectedId] = React.useState<
    string | undefined
  >(defaultSelectedId)
  const currentSelectedId = selectedId ?? internalSelectedId
  const selectedCluster = clusters.find((cluster) => cluster.id === currentSelectedId)

  function handleSelect(clusterId: string) {
    if (selectedId === undefined) setInternalSelectedId(clusterId)
    const cluster = clusters.find((item) => item.id === clusterId)
    if (cluster) onSelectCluster?.(cluster)
  }

  return (
    <div
      data-slot="cluster-view"
      className={cn(clusterViewVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span
          aria-hidden
          className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-rx-violet"
        >
          <Hash size={16} weight="light" />
        </span>
        <h3 className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">
          {heading}
        </h3>
        <Badge
          variant="secondary"
          className="shrink-0 font-dotmatrix text-[0.65rem] tabular-nums"
          aria-label={`${clusters.length} clusters`}
        >
          {clusters.length} clusters
        </Badge>
      </div>

      {clusters.length === 0 ? (
        <p
          data-slot="cluster-view-empty"
          className="mt-4 rounded-lg border border-dashed border-border/35 px-3 py-4 text-sm font-normal text-muted-foreground"
        >
          {emptyMessage}
        </p>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="s02-list-in flex min-w-0 flex-col gap-2">
            {clusters.map((cluster) => (
              <ClusterCard
                key={cluster.id}
                name={cluster.name}
                size={cluster.size}
                centroid={cluster.centroid}
                tone={cluster.tone ?? "sky"}
                description={cluster.description}
                share={cluster.share}
                selected={cluster.id === currentSelectedId}
                onSelect={() => handleSelect(cluster.id)}
              />
            ))}
          </div>

          <div className="min-w-0">
            <div className="overflow-hidden rounded-lg border border-border/35 bg-muted/30">
              <svg
                viewBox="0 0 100 60"
                role="img"
                aria-label="Cluster map"
                className="block h-44 w-full lg:h-full lg:min-h-44"
              >
                {clusters.map((cluster, clusterIndex) => {
                  const tone = cluster.tone ?? "sky"
                  const cx = ((clamp(cluster.centroid.x, -1, 1) + 1) / 2) * 100
                  const cy = (1 - (clamp(cluster.centroid.y, -1, 1) + 1) / 2) * 60
                  const memberCount = clamp(Math.round(Math.sqrt(cluster.size)), 3, 9)
                  const dimmed =
                    currentSelectedId !== undefined &&
                    cluster.id !== currentSelectedId
                  return (
                    <g
                      key={cluster.id}
                      data-slot="cluster-map-group"
                      data-cluster-id={cluster.id}
                      opacity={dimmed ? 0.25 : 1}
                      style={{ transitionDelay: `${Math.min(clusterIndex * 60, 240)}ms` }}
                      className="s02-overlay-in transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                    >
                      <circle
                        cx={cx}
                        cy={cy}
                        r={3.2}
                        fill="none"
                        stroke={TONE_FILL[tone]}
                        strokeWidth={0.6}
                        aria-hidden
                      />
                      {MEMBER_OFFSETS.slice(0, memberCount).map(([dx, dy], index) => (
                        <circle
                          key={index}
                          cx={clamp(cx + dx, 2, 98)}
                          cy={clamp(cy + dy, 2, 58)}
                          r={1.3}
                          fill={TONE_FILL[tone]}
                          opacity={0.9}
                          aria-hidden
                        />
                      ))}
                    </g>
                  )
                })}
              </svg>
            </div>
            <p
              key={currentSelectedId ?? "none"}
              data-slot="cluster-view-readout"
              aria-live="polite"
              className="s02-overlay-in mt-3 flex min-h-11 min-w-0 flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-border/35 bg-background px-3 py-2"
            >
              {selectedCluster ? (
                <>
                  <span className="min-w-0 truncate text-sm font-normal text-foreground">
                    {selectedCluster.name}
                  </span>
                  <span className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
                    centroid x {formatCoord(selectedCluster.centroid.x)} · y{" "}
                    {formatCoord(selectedCluster.centroid.y)} · n=
                    {selectedCluster.size.toLocaleString("en-US")}
                  </span>
                </>
              ) : (
                <span className="text-sm font-normal text-muted-foreground">
                  Select a cluster to inspect its centroid.
                </span>
              )}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export { ClusterView }
