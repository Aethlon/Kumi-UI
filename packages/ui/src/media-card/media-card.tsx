import * as React from "react"
import { PauseIcon as Pause, PlayIcon as Play, VideoCameraIcon as VideoCamera } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Card } from "../card/card"
import { mediaCardVariants, type MediaCardVariantProps } from "./media-card.variants"
import type { MediaCardProps } from "./media-card.types"

function initialsOf(label: string) {
  return label
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("")
}

function MediaCard({
  media,
  playing,
  onPlayToggle,
  variant,
  size,
  className,
  ...props
}: MediaCardProps & MediaCardVariantProps) {
  const [internalPlaying, setInternalPlaying] = React.useState(false)
  const [imgError, setImgError] = React.useState(false)
  const isPlaying = playing ?? internalPlaying

  React.useEffect(() => setImgError(false), [media.src])
  React.useEffect(() => setInternalPlaying(false), [media.id])

  function toggle() {
    const next = !isPlaying
    if (playing === undefined) setInternalPlaying(next)
    onPlayToggle?.(media, next)
  }

  const thumb = media.src

  return (
    <Card
      size={size ?? "default"}
      data-slot="media-card"
      data-playing={isPlaying || undefined}
      className={cn(mediaCardVariants({ variant, size }), "gap-0 py-0", className)}
      {...props}
    >
      <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-muted">
        <span
          aria-hidden
          className="absolute inset-0 flex items-center justify-center text-muted-foreground/70"
        >
          <VideoCamera size={size === "sm" ? 24 : 30} weight="light" />
        </span>
        {thumb && !imgError ? (
          <img
            src={thumb}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="absolute inset-0 size-full object-cover"
          />
        ) : null}

        {isPlaying ? (
          <Badge
            variant="outline"
            className="s02-pop-in absolute top-2 left-2 z-10 border-brand/40 bg-brand/10 font-dotmatrix text-[0.65rem] tracking-widest text-brand uppercase motion-reduce:animate-none"
          >
            Playing
          </Badge>
        ) : null}

        <span className="absolute inset-0 z-10 flex items-center justify-center">
          <Button
            variant="secondary"
            size="icon-lg"
            aria-label={isPlaying ? `Pause ${media.title}` : `Play ${media.title}`}
            aria-pressed={isPlaying}
            onClick={toggle}
            className={cn(
              "size-11 rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-modal)] transition-[transform,background-color] duration-200 ease-[var(--ease-snappy)] motion-safe:hover:scale-105 motion-safe:active:scale-95 motion-reduce:transition-none",
              isPlaying && "bg-brand text-brand-foreground hover:bg-brand/90"
            )}
          >
            <span
              key={String(isPlaying)}
              className="s02-pop-in inline-flex motion-reduce:animate-none"
            >
              {isPlaying ? (
                <Pause size={18} weight="fill" aria-hidden />
              ) : (
                <Play size={18} weight="fill" aria-hidden className="translate-x-px" />
              )}
            </span>
          </Button>
        </span>

        {media.duration ? (
          <Badge
            variant="outline"
            className="absolute right-2 bottom-2 z-10 border-border/35 bg-card/95 font-dotmatrix text-[0.7rem] tracking-wide text-foreground tabular-nums"
          >
            {media.duration}
          </Badge>
        ) : null}
      </div>

      <div className="flex min-w-0 flex-col gap-1.5 px-3 py-2.5">
        <p className="truncate text-sm font-normal text-foreground" title={media.title}>
          {media.title}
        </p>
        {media.creator ? (
          <span className="flex min-w-0 items-center gap-2">
            <Avatar size="sm" aria-hidden className="shrink-0">
              <AvatarFallback className="font-dotmatrix text-[0.65rem] tracking-wide">
                {media.creatorInitials ?? initialsOf(media.creator)}
              </AvatarFallback>
            </Avatar>
            <span className="min-w-0 flex-1 truncate text-xs font-normal text-muted-foreground">
              {media.creator}
            </span>
            {media.meta ? (
              <span className="shrink-0 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase tabular-nums">
                {media.meta}
              </span>
            ) : null}
          </span>
        ) : media.meta ? (
          <p className="truncate font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase tabular-nums">
            {media.meta}
          </p>
        ) : null}
      </div>
    </Card>
  )
}

export { MediaCard }
