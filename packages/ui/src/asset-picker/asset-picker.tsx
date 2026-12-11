import * as React from "react"
import { ImageIcon as Image } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { AssetCard } from "../asset-card/asset-card"
import type { AssetItem } from "../asset-card/asset-card.types"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { SearchInput } from "../search-input/search-input"
import { assetPickerVariants, type AssetPickerVariantProps } from "./asset-picker.variants"
import type { AssetPickerProps } from "./asset-picker.types"

function matches(asset: AssetItem, query: string) {
  const haystack = `${asset.name} ${asset.kind} ${asset.size ?? ""} ${asset.dimensions ?? ""}`.toLowerCase()
  return haystack.includes(query.trim().toLowerCase())
}

function AssetPicker({
  assets,
  selectedIds,
  defaultSelectedIds = [],
  onSelectionChange,
  onConfirm,
  onCancel,
  title = "Select assets",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  searchPlaceholder = "Search assets…",
  variant,
  size,
  className,
  ...props
}: AssetPickerProps & AssetPickerVariantProps) {
  const [internal, setInternal] = React.useState<string[]>(defaultSelectedIds)
  const [query, setQuery] = React.useState("")
  const selected = selectedIds ?? internal
  const filtered = assets.filter((asset) => matches(asset, query))
  const selectedAssets = assets.filter((asset) => selected.includes(asset.id))

  function commit(next: string[]) {
    if (selectedIds === undefined) setInternal(next)
    onSelectionChange?.(next)
  }

  function toggle(asset: AssetItem, next: boolean) {
    commit(next ? [...selected, asset.id] : selected.filter((id) => id !== asset.id))
  }

  function selectFiltered() {
    const next = [...new Set([...selected, ...filtered.map((asset) => asset.id)])]
    commit(next)
  }

  return (
    <div
      data-slot="asset-picker"
      className={cn(assetPickerVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-col gap-3 px-4 pt-4">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <h3 className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</h3>
          <Badge
            variant="outline"
            aria-live="polite"
            className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase tabular-nums"
          >
            {selected.length} selected
          </Badge>
          <Button
            variant="ghost"
            size="sm"
            onClick={selectFiltered}
            disabled={filtered.length === 0}
          >
            Select all
          </Button>
        </div>
        <SearchInput
          value={query}
          onValueChange={setQuery}
          placeholder={searchPlaceholder}
          aria-label="Search assets"
          className="w-full max-w-none"
        />
      </div>

      <div className="max-h-[26rem] overflow-y-auto overscroll-contain px-4 py-3">
        {filtered.length === 0 ? (
          <div
            data-slot="asset-picker-empty"
            className="s02-pop-in flex flex-col items-center gap-2 rounded-xl border border-border/35 bg-muted/30 px-4 py-10 text-center motion-reduce:animate-none"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
              <Image size={20} weight="light" aria-hidden />
            </span>
            <p className="text-sm font-normal text-foreground">
              {query ? `No assets match “${query}”` : "No assets yet"}
            </p>
            <p className="max-w-xs text-sm font-normal text-muted-foreground">
              {query ? "Try a different name, kind or size." : "Assets you generate or upload will appear here."}
            </p>
            {query ? (
              <Button variant="secondary" size="sm" onClick={() => setQuery("")}>
                Clear filter
              </Button>
            ) : null}
          </div>
        ) : (
          <div className="s02-list-in grid grid-cols-2 gap-3 sm:grid-cols-3">
            {filtered.map((asset) => (
              <AssetCard
                key={asset.id}
                asset={asset}
                size="sm"
                selected={selected.includes(asset.id)}
                onToggleSelect={toggle}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-wrap items-center gap-2 border-t border-border/35 bg-muted/30 px-4 py-3">
        <p aria-live="polite" className="min-w-0 flex-1 truncate font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase tabular-nums">
          {selected.length === 0
            ? "Nothing selected"
            : `${selected.length} of ${assets.length} selected`}
        </p>
        <span className="flex shrink-0 gap-2">
          {onCancel ? (
            <Button variant="ghost" size="sm" onClick={onCancel}>
              {cancelLabel}
            </Button>
          ) : null}
          <Button
            size="sm"
            disabled={selected.length === 0}
            onClick={() => onConfirm?.(selected, selectedAssets)}
          >
            {confirmLabel}
            {selected.length > 0 ? ` (${selected.length})` : ""}
          </Button>
        </span>
      </div>
    </div>
  )
}

export { AssetPicker }
