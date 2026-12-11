import * as React from "react"
import { VideoCameraIcon as VideoCamera } from "@kumi/icons"

import { useLongPress } from "@kumi/hooks"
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

interface MediaGridTileProps {
  item: MediaItem
  playing: boolean
  onPlayToggle: (media: MediaItem, next: boolean) => void
  onLongPress?: (media: MediaItem) => void
}

function MediaGridTile({ item, playing, onPlayToggle, onLongPress }: MediaGridTileProps) {
  const longPress = useLongPress({
    onLongPress: onLongPress ? () => onLongPress(item) : undefined,
    disabled: !onLongPress,
  })

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    longPress.handlers.onKeyDown(event)
    if ((event.shiftKey && event.key === "F10") || event.key === "ContextMenu") {
      longPress.handlers.onClickCapture({
        preventDefault() {},
        stopPropagation() {},
      } as unknown as React.MouseEvent)
    }
  }

  return (
    <div
      data-holding={longPress.pressing || undefined}
      {...longPress.handlers}
      onKeyDown={handleKeyDown}
      className="relative min-w-0 transition-transform duration-[120ms] ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
    >
      <MediaCard media={item} playing={playing} onPlayToggle={onPlayToggle} className="h-full w-full" />
      <span
        aria-hidden
        data-slot="media-grid-hold"
        className="absolute bottom-0 left-2 z-10 h-0.5 rounded-full bg-brand transition-[width] ease-linear motion-reduce:transition-none"
        style={{
          width: longPress.pressing ? "calc(100% - 1rem)" : "0%",
          transitionDuration: longPress.pressing ? `${longPress.threshold}ms` : "120ms",
        }}
      />
    </div>
  )
}

function MediaGrid({
  items,
  playingId,
  defaultPlayingId = null,
  onPlayingChange,
  onLongPress,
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
      className={cn(mediaGridVariants({ variant, size }), "max-w-full", className)}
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
            <span
              key={activeId ?? `count-${items.length}`}
              className="s02-pop-in inline-block motion-reduce:animate-none"
            >
              {activeId ? "1 playing" : `${items.length} videos`}
            </span>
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
        <div className={cn(mediaGridColumnsVariants({ size }), "s02-list-in motion-reduce:animate-none")}>
          {items.map((item) => (
            <MediaGridTile
              key={item.id}
              item={item}
              playing={activeId === item.id}
              onPlayToggle={handleToggle}
              onLongPress={onLongPress}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export { MediaGrid }
