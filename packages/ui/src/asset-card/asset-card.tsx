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

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Card } from "../card/card"
import { Checkbox } from "../checkbox/checkbox"
import { assetCardVariants, type AssetCardVariantProps } from "./asset-card.variants"
import type { AssetCardProps, AssetKind } from "./asset-card.types"

const KIND_LABEL: Record<AssetKind, string> = {
  image: "IMG",
  video: "VIDEO",
  audio: "AUDIO",
  file: "FILE",
}

function KindIcon({ kind, size = 28 }: { kind: AssetKind; size?: number }) {
  const common = { size, weight: "light" as const, "aria-hidden": true }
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

function AssetCard({
  asset,
  selected = false,
  onToggleSelect,
  onPreview,
  onDownload,
  onDelete,
  variant,
  size,
  className,
  ...props
}: AssetCardProps & AssetCardVariantProps) {
  const [imgError, setImgError] = React.useState(false)
  const [imgLoaded, setImgLoaded] = React.useState(false)

  React.useEffect(() => {
    setImgError(false)
    setImgLoaded(false)
  }, [asset.src])

  const meta = [asset.size, asset.dimensions, asset.duration].filter(Boolean).join(" · ")
  const hasActions = Boolean(onPreview || onDownload || onDelete)
  const showCheckbox = Boolean(onToggleSelect)

  return (
    <Card
      size={size ?? "default"}
      data-slot="asset-card"
      data-selected={selected || undefined}
      data-kind={asset.kind}
      className={cn(assetCardVariants({ variant, size }), "gap-0 py-0", className)}
      {...props}
    >
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-muted">
        <span
          aria-hidden
          className="absolute inset-0 flex items-center justify-center text-muted-foreground/70"
        >
          <KindIcon kind={asset.kind} size={size === "sm" ? 22 : 28} />
        </span>
        {asset.src && !imgError ? (
          <img
            src={asset.src}
            alt=""
            loading="lazy"
            decoding="async"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
            className={cn(
              "absolute inset-0 size-full object-cover transition-opacity duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              imgLoaded ? "opacity-100" : "opacity-0",
            )}
          />
        ) : null}

        {showCheckbox ? (
          <span className="absolute top-2 left-2 z-10 inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border/35 bg-card p-1 shadow-[var(--shadow-surface)]">
            <Checkbox
              checked={selected}
              aria-label={`Select ${asset.name}`}
              onCheckedChange={(checked) => onToggleSelect?.(asset, checked)}
            />
          </span>
        ) : null}

        {hasActions ? (
          <div
            className={cn(
              "absolute top-2 right-2 z-10 flex gap-1 transition-[opacity,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              "opacity-100 lg:translate-y-0.5 lg:opacity-0 lg:group-hover/asset-card:translate-y-0 lg:group-hover/asset-card:opacity-100 lg:focus-within:translate-y-0 lg:focus-within:opacity-100"
            )}
          >
            {onPreview ? (
              <Button
                variant="secondary"
                size="icon-sm"
                aria-label={`Preview ${asset.name}`}
                onClick={() => onPreview(asset)}
                className="min-h-11 min-w-11 bg-card text-foreground shadow-[var(--shadow-surface)] focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <Eye size={14} weight="light" aria-hidden />
              </Button>
            ) : null}
            {onDownload ? (
              <Button
                variant="secondary"
                size="icon-sm"
                aria-label={`Download ${asset.name}`}
                onClick={() => onDownload(asset)}
                className="min-h-11 min-w-11 bg-card text-foreground shadow-[var(--shadow-surface)] focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <DownloadSimple size={14} weight="light" aria-hidden />
              </Button>
            ) : null}
            {onDelete ? (
              <Button
                variant="destructive"
                size="icon-sm"
                aria-label={`Delete ${asset.name}`}
                onClick={() => onDelete(asset)}
                className="min-h-11 min-w-11 bg-card shadow-[var(--shadow-surface)] focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <Trash size={14} weight="light" aria-hidden />
              </Button>
            ) : null}
          </div>
        ) : null}

        <Badge
          variant="outline"
          className="absolute bottom-2 left-2 z-10 gap-1 border-border/35 bg-card/95 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
        >
          <KindIcon kind={asset.kind} size={12} />
          {KIND_LABEL[asset.kind]}
        </Badge>
      </div>

      <div className="flex min-w-0 flex-col gap-1 px-3 py-2.5">
        <p className="truncate text-sm font-normal text-foreground" title={asset.name}>
          {asset.name}
          {selected ? <span className="sr-only"> (selected)</span> : null}
        </p>
        {meta ? (
          <p className="truncate font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase tabular-nums">
            {meta}
          </p>
        ) : null}
      </div>
    </Card>
  )
}

export { AssetCard }
