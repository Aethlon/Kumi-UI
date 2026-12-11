import * as React from "react"
import { HashIcon as Hash } from "@kumi/icons"

import { cn } from "@kumi/utils"

import {
  clusterCardToneVariants,
  clusterCardVariants,
  type ClusterCardVariantProps,
} from "./cluster-card.variants"
import type { ClusterCardProps } from "./cluster-card.types"

function formatCoord(value: number) {
  return `${value >= 0 ? "+" : "−"}${Math.abs(value).toFixed(2)}`
}

function ClusterCard({
  className,
  variant,
  density,
  selected = false,
  name,
  size: memberCount,
  centroid,
  tone = "sky",
  description,
  share,
  onSelect,
  onClick,
  onKeyDown,
  ...props
}: ClusterCardProps & ClusterCardVariantProps) {
  const interactive = typeof onSelect === "function"

  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    onSelect?.()
    onClick?.(event)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented || !interactive) return
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      onSelect?.()
    }
  }

  return (
    <div
      data-slot="cluster-card"
      data-tone={tone}
      data-selected={selected}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-pressed={interactive ? selected : undefined}
      aria-label={interactive ? `${name}, ${memberCount} members` : undefined}
      onClick={interactive ? handleClick : onClick}
      onKeyDown={handleKeyDown}
      className={cn(
        clusterCardVariants({ variant, density, selected }),
        interactive &&
          "min-h-11 cursor-pointer transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent/60 active:scale-[0.99] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none motion-reduce:active:scale-100",
        className,
      )}
      {...props}
    >
      <span aria-hidden className={clusterCardToneVariants({ tone })}>
        <Hash size={16} weight="light" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-normal text-foreground">
          {name}
        </span>
        {description ? (
          <span className="mt-0.5 line-clamp-2 block text-xs font-normal break-words text-muted-foreground">
            {description}
          </span>
        ) : null}
        <span className="mt-1 flex flex-wrap gap-x-3 font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
          <span>n={memberCount.toLocaleString("en-US")}</span>
          {centroid ? (
            <span>
              x {formatCoord(centroid.x)} · y {formatCoord(centroid.y)}
            </span>
          ) : null}
          {share !== undefined ? (
            <span>{Math.round(Math.min(1, Math.max(0, share)) * 100)}%</span>
          ) : null}
        </span>
      </span>
    </div>
  )
}

export { ClusterCard }
