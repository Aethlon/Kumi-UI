import * as React from "react"
import { ImageIcon as Image } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { AssetCard } from "../asset-card/asset-card"
import type { AssetItem } from "../asset-card/asset-card.types"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import {
  assetGridColumnsVariants,
  assetGridVariants,
  type AssetGridVariantProps,
} from "./asset-grid.variants"
import type { AssetGridProps } from "./asset-grid.types"

function AssetGrid({
  assets,
  selectedIds,
  defaultSelectedIds = [],
  onSelectionChange,
  onPreview,
  onDownload,
  onDelete,
  title,
  emptyTitle = "No assets yet",
  emptyDescription = "Assets you generate or upload will appear here.",
  variant,
  size = "default",
  className,
  ...props
}: AssetGridProps & AssetGridVariantProps) {
  const [internal, setInternal] = React.useState<string[]>(defaultSelectedIds)
  const selected = selectedIds ?? internal

  function commit(next: string[]) {
    if (selectedIds === undefined) setInternal(next)
    onSelectionChange?.(next)
  }

  function toggle(asset: AssetItem, next: boolean) {
    commit(next ? [...selected, asset.id] : selected.filter((id) => id !== asset.id))
  }

  function selectAll() {
    commit(assets.map((asset) => asset.id))
  }

  function clear() {
    commit([])
  }

  const showHeader = Boolean(title || assets.length > 0)

  return (
    <div
      data-slot="asset-grid"
      data-size={size}
      className={cn(assetGridVariants({ variant, size }), className)}
      {...props}
    >
      {showHeader ? (
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          {title ? (
            <h3 className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</h3>
          ) : (
            <span className="min-w-0 flex-1" />
          )}
          <Badge
            variant="outline"
            aria-live="polite"
            className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase tabular-nums"
          >
            {selected.length} selected
          </Badge>
          <Button variant="ghost" size="sm" onClick={selectAll} disabled={assets.length === 0}>
            Select all
          </Button>
          <Button variant="ghost" size="sm" onClick={clear} disabled={selected.length === 0}>
            Clear
          </Button>
        </div>
      ) : null}

      {assets.length === 0 ? (
        <div
          data-slot="asset-grid-empty"
          className="s02-pop-in flex flex-col items-center gap-2 rounded-2xl border border-border/35 bg-muted/30 px-4 py-10 text-center motion-reduce:animate-none"
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
            <Image size={20} weight="light" aria-hidden />
          </span>
          <p className="text-sm font-normal text-foreground">{emptyTitle}</p>
          <p className="max-w-xs text-sm font-normal text-muted-foreground">{emptyDescription}</p>
        </div>
      ) : (
        <div className={cn(assetGridColumnsVariants({ size }), "s02-list-in")}>
          {assets.map((asset) => (
            <AssetCard
              key={asset.id}
              asset={asset}
              selected={selected.includes(asset.id)}
              onToggleSelect={toggle}
              onPreview={onPreview}
              onDownload={onDownload}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export { AssetGrid }
