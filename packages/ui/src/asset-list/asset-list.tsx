import * as React from "react"
import {
  DownloadSimpleIcon as DownloadSimple,
  EyeIcon as Eye,
  FileIcon as File,
  ImageIcon as Image,
  MusicNoteIcon as MusicNote,
  TrashIcon as Trash,
  VideoCameraIcon as VideoCamera,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import type { AssetItem, AssetKind } from "../asset-card/asset-card.types"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Checkbox } from "../checkbox/checkbox"
import {
  assetListRowVariants,
  assetListVariants,
  type AssetListRowVariantProps,
  type AssetListVariantProps,
} from "./asset-list.variants"
import type { AssetListProps } from "./asset-list.types"

const KIND_LABEL: Record<AssetKind, string> = {
  image: "IMG",
  video: "VIDEO",
  audio: "AUDIO",
  file: "FILE",
}

function KindGlyph({ kind }: { kind: AssetKind }) {
  const common = { size: 18, weight: "light" as const, "aria-hidden": true }
  switch (kind) {
    case "image":
      return <Image {...common} />
    case "video":
      return <VideoCamera {...common} />
    case "audio":
      return <MusicNote {...common} />
    default:
      return <File {...common} />
  }
}

function AssetListThumb({ asset }: { asset: AssetItem }) {
  const [imgError, setImgError] = React.useState(false)
  React.useEffect(() => setImgError(false), [asset.src])
  return (
    <span className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted text-muted-foreground">
      <KindGlyph kind={asset.kind} />
      {asset.src && !imgError ? (
        <img
          src={asset.src}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="absolute inset-0 size-full object-cover"
        />
      ) : null}
    </span>
  )
}

function AssetList({
  assets,
  selectedIds,
  defaultSelectedIds,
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
}: AssetListProps & AssetListVariantProps) {
  const [internal, setInternal] = React.useState<string[]>(defaultSelectedIds ?? [])
  const selected = selectedIds ?? internal
  const selectable = Boolean(onSelectionChange || selectedIds !== undefined || defaultSelectedIds !== undefined)
  const hasActions = Boolean(onPreview || onDownload || onDelete)

  function toggle(asset: AssetItem, next: boolean) {
    const ids = next ? [...selected, asset.id] : selected.filter((id) => id !== asset.id)
    if (selectedIds === undefined) setInternal(ids)
    onSelectionChange?.(ids)
  }

  return (
    <div
      data-slot="asset-list"
      data-size={size}
      className={cn(assetListVariants({ variant, size }), className)}
      {...props}
    >
      {title || assets.length > 0 ? (
        <div className="flex items-center gap-2 border-b border-border/35 px-3 py-2.5">
          {title ? (
            <h3 className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</h3>
          ) : (
            <span className="flex-1" />
          )}
          <Badge
            variant="outline"
            aria-live="polite"
            className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase tabular-nums"
          >
            {selected.length} selected
          </Badge>
        </div>
      ) : null}

      {assets.length === 0 ? (
        <div data-slot="asset-list-empty" className="s02-pop-in flex flex-col items-center gap-2 px-4 py-10 text-center motion-reduce:animate-none">
          <span className="flex size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
            <Image size={20} weight="light" aria-hidden />
          </span>
          <p className="text-sm font-normal text-foreground">{emptyTitle}</p>
          <p className="max-w-xs text-sm font-normal text-muted-foreground">{emptyDescription}</p>
        </div>
      ) : (
        <ul className="s02-list-in divide-y divide-border/35">
          {assets.map((asset) => {
            const isSelected = selected.includes(asset.id)
            const rowSize: AssetListRowVariantProps["size"] = size
            return (
              <li
                key={asset.id}
                data-slot="asset-list-row"
                data-selected={isSelected || undefined}
                className={cn(assetListRowVariants({ size: rowSize }))}
              >
                {selectable ? (
                  <span className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center">
                    <Checkbox
                      checked={isSelected}
                      aria-label={`Select ${asset.name}`}
                      onCheckedChange={(checked) => toggle(asset, checked)}
                      className="shrink-0"
                    />
                  </span>
                ) : null}
                <AssetListThumb asset={asset} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-normal text-foreground" title={asset.name}>
                    {asset.name}
                    {isSelected ? <span className="sr-only"> (selected)</span> : null}
                  </span>
                  <span className="block truncate font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase tabular-nums sm:hidden">
                    {[asset.size, asset.modified].filter(Boolean).join(" · ")}
                  </span>
                </span>
                <Badge
                  variant="outline"
                  className="hidden w-16 shrink-0 justify-center font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase sm:inline-flex"
                >
                  {KIND_LABEL[asset.kind]}
                </Badge>
                <span className="hidden w-20 shrink-0 text-right font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase tabular-nums md:block">
                  {asset.size ?? "—"}
                </span>
                <span className="hidden w-24 shrink-0 text-right font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase tabular-nums lg:block">
                  {asset.modified ?? asset.dimensions ?? "—"}
                </span>
                {hasActions ? (
                  <span
                    className={cn(
                      "flex shrink-0 gap-0.5 transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                      "opacity-100 lg:opacity-0 lg:group-hover/asset-row:opacity-100 lg:focus-within:opacity-100"
                    )}
                  >
                    {onPreview ? (
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Preview ${asset.name}`}
                        onClick={() => onPreview(asset)}
                        className="min-h-11 min-w-11 focus-visible:ring-3 focus-visible:ring-ring/50"
                      >
                        <Eye size={15} weight="light" aria-hidden />
                      </Button>
                    ) : null}
                    {onDownload ? (
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Download ${asset.name}`}
                        onClick={() => onDownload(asset)}
                        className="min-h-11 min-w-11 focus-visible:ring-3 focus-visible:ring-ring/50"
                      >
                        <DownloadSimple size={15} weight="light" aria-hidden />
                      </Button>
                    ) : null}
                    {onDelete ? (
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Delete ${asset.name}`}
                        onClick={() => onDelete(asset)}
                        className="min-h-11 min-w-11 text-destructive hover:text-destructive focus-visible:ring-3 focus-visible:ring-ring/50"
                      >
                        <Trash size={15} weight="light" aria-hidden />
                      </Button>
                    ) : null}
                  </span>
                ) : null}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { AssetList }
