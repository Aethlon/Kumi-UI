import * as React from "react"
import { CaretLeft, CaretRight, VideoCamera } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { MediaCard } from "../media-card/media-card"
import type { MediaItem } from "../media-card/media-card.types"
import {
  mediaRowTrackVariants,
  mediaRowVariants,
  type MediaRowTrackVariantProps,
  type MediaRowVariantProps,
} from "./media-row.variants"
import type { MediaRowProps } from "./media-row.types"

function MediaRow({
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
}: MediaRowProps & MediaRowVariantProps) {
  const [internal, setInternal] = React.useState<string | null>(defaultPlayingId)
  const [canScrollBack, setCanScrollBack] = React.useState(false)
  const [canScrollForward, setCanScrollForward] = React.useState(false)
  const trackRef = React.useRef<HTMLDivElement>(null)
  const activeId = playingId !== undefined ? playingId : internal
  const itemSize: MediaRowTrackVariantProps["size"] = size

  const updateArrows = React.useCallback(() => {
    const el = trackRef.current
    if (!el) return
    setCanScrollBack(el.scrollLeft > 4)
    setCanScrollForward(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  React.useEffect(() => {
    updateArrows()
  }, [items.length, updateArrows])

  function handleToggle(media: MediaItem, next: boolean) {
    const id = next ? media.id : null
    if (playingId === undefined) setInternal(id)
    onPlayingChange?.(id, media, next)
  }

  function scrollByDirection(direction: 1 | -1) {
    const el = trackRef.current
    if (!el || typeof el.scrollBy !== "function") return
    const reduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el.scrollBy({
      left: direction * Math.round(el.clientWidth * 0.8),
      behavior: reduced ? "auto" : "smooth",
    })
  }

  return (
    <div
      data-slot="media-row"
      data-size={size}
      className={cn(mediaRowVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-2">
        {title ? (
          <h3 className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</h3>
        ) : (
          <span className="min-w-0 flex-1" />
        )}
        <span className="flex shrink-0 gap-1.5">
          <Button
            variant="secondary"
            size="icon-sm"
            aria-label="Scroll media back"
            disabled={!canScrollBack}
            onClick={() => scrollByDirection(-1)}
          >
            <CaretLeft size={15} weight="light" aria-hidden />
          </Button>
          <Button
            variant="secondary"
            size="icon-sm"
            aria-label="Scroll media forward"
            disabled={!canScrollForward}
            onClick={() => scrollByDirection(1)}
          >
            <CaretRight size={15} weight="light" aria-hidden />
          </Button>
        </span>
      </div>

      {items.length === 0 ? (
        <div
          data-slot="media-row-empty"
          className="flex flex-col items-center gap-2 rounded-2xl border border-border/35 bg-muted/30 px-4 py-10 text-center"
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
            <VideoCamera size={20} weight="light" aria-hidden />
          </span>
          <p className="text-sm font-normal text-foreground">{emptyTitle}</p>
          <p className="max-w-xs text-sm font-normal text-muted-foreground">{emptyDescription}</p>
        </div>
      ) : (
        <div
          ref={trackRef}
          role="region"
          aria-label={title ?? "Media row"}
          tabIndex={0}
          onScroll={updateArrows}
          className="flex snap-x gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          {items.map((item) => (
            <div key={item.id} className={cn("shrink-0 snap-start", mediaRowTrackVariants({ size: itemSize }))}>
              <MediaCard
                media={item}
                playing={activeId === item.id}
                onPlayToggle={handleToggle}
                className="h-full w-full"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export { MediaRow }
