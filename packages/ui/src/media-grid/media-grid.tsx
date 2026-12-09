import * as React from "react"
import { VideoCamera } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { MediaCard } from "../media-card/media-card"
import type { MediaItem } from "../media-card/media-card.types"
import {
  mediaGridColumnsVariants,
  mediaGridVariants,
  type MediaGridVariantProps,
} from "./media-grid.variants"
import type { MediaGridProps } from "./media-grid.types"

function MediaGrid({
  items,
  playingId,
  defaultPlayingId = null,
  onPlayingChange,
  title,
  emptyTitle = "No media yet",
  emptyDescription = "Videos you generate or upload will appear here.",
  variant,
  size = "default",
  className,
  ...props
}: MediaGridProps & MediaGridVariantProps) {
  const [internal, setInternal] = React.useState<string | null>(defaultPlayingId)
  const activeId = playingId !== undefined ? playingId : internal

  function handleToggle(media: MediaItem, next: boolean) {
    const id = next ? media.id : null
    if (playingId === undefined) setInternal(id)
    onPlayingChange?.(id, media, next)
  }

  return (
    <div
      data-slot="media-grid"
      data-size={size}
      className={cn(mediaGridVariants({ variant, size }), className)}
      {...props}
    >
      {title || items.length > 0 ? (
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
            {activeId ? "1 playing" : `${items.length} videos`}
          </Badge>
        </div>
      ) : null}

      {items.length === 0 ? (
        <div
          data-slot="media-grid-empty"
          className="flex flex-col items-center gap-2 rounded-2xl border border-border/35 bg-muted/30 px-4 py-10 text-center"
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
            <VideoCamera size={20} weight="light" aria-hidden />
          </span>
          <p className="text-sm font-normal text-foreground">{emptyTitle}</p>
          <p className="max-w-xs text-sm font-normal text-muted-foreground">{emptyDescription}</p>
        </div>
      ) : (
        <div className={cn(mediaGridColumnsVariants({ size }))}>
          {items.map((item) => (
            <MediaCard
              key={item.id}
              media={item}
              playing={activeId === item.id}
              onPlayToggle={handleToggle}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export { MediaGrid }
