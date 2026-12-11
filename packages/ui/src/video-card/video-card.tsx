import * as React from "react"
import {
  CheckIcon as Check,
  PauseIcon as Pause,
  PlayIcon as Play,
  VideoCameraIcon as VideoCamera,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Card } from "../card/card"
import { Progress, ProgressIndicator } from "../progress/progress"
import { videoCardVariants, type VideoCardVariantProps } from "./video-card.variants"
import type { VideoCardProps } from "./video-card.types"

function clampProgress(value: number | undefined) {
  if (value === undefined || Number.isNaN(value)) return 0
  return Math.min(100, Math.max(0, Math.round(value)))
}

function formatRemaining(totalSeconds: number, progress: number) {
  const remaining = Math.max(0, Math.round(totalSeconds * (1 - progress / 100)))
  const minutes = Math.floor(remaining / 60)
  const seconds = remaining % 60
  if (minutes >= 60) {
    const hours = Math.floor(minutes / 60)
    return `${hours}:${String(minutes % 60).padStart(2, "0")}:${String(seconds).padStart(2, "0")} LEFT`
  }
  return `${minutes}:${String(seconds).padStart(2, "0")} LEFT`
}

function initialsOf(label: string) {
  return label
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("")
}

function VideoCard({
  video,
  playing,
  onPlayToggle,
  variant,
  size,
  className,
  ...props
}: VideoCardProps & VideoCardVariantProps) {
  const [internalPlaying, setInternalPlaying] = React.useState(false)
  const [imgError, setImgError] = React.useState(false)
  const isPlaying = playing ?? internalPlaying
  const progress = clampProgress(video.progress)
  const watched = progress >= 100

  React.useEffect(() => setImgError(false), [video.src])
  React.useEffect(() => setInternalPlaying(false), [video.id])

  function toggle() {
    const next = !isPlaying
    if (playing === undefined) setInternalPlaying(next)
    onPlayToggle?.(video, next)
  }

  return (
    <Card
      size={size ?? "default"}
      data-slot="video-card"
      data-playing={isPlaying || undefined}
      data-progress={progress}
      className={cn(videoCardVariants({ variant, size }), "gap-0 py-0", className)}
      {...props}
    >
      <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-muted">
        <span
          aria-hidden
          className="absolute inset-0 flex items-center justify-center text-muted-foreground/70"
        >
          <VideoCamera size={size === "sm" ? 24 : 30} weight="light" />
        </span>
        {video.src && !imgError ? (
          <img
            src={video.src}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="absolute inset-0 size-full object-cover"
          />
        ) : null}

        {watched ? (
          <Badge
            variant="outline"
            className="absolute top-2 left-2 z-10 gap-1 border-brand/40 bg-brand/10 font-dotmatrix text-[0.65rem] tracking-widest text-brand uppercase"
          >
            <Check size={12} weight="light" aria-hidden />
            Watched
          </Badge>
        ) : progress > 0 ? (
          <Badge
            variant="outline"
            className="absolute top-2 left-2 z-10 border-border/35 bg-card/95 font-dotmatrix text-[0.65rem] tracking-wide text-foreground tabular-nums"
          >
            {progress}% WATCHED
          </Badge>
        ) : null}

        <span className="absolute inset-0 z-10 flex items-center justify-center">
          <Button
            variant="secondary"
            size="icon-lg"
            aria-label={isPlaying ? `Pause ${video.title}` : `Play ${video.title}`}
            aria-pressed={isPlaying}
            onClick={toggle}
            className={cn(
              "size-11 rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-modal)] transition-[transform,background-color] duration-200 ease-[var(--ease-snappy)] motion-safe:hover:scale-105 active:scale-95 motion-reduce:transition-none",
              isPlaying && "bg-brand text-brand-foreground hover:bg-brand/90"
            )}
          >
            {isPlaying ? (
              <Pause size={18} weight="fill" aria-hidden />
            ) : (
              <Play size={18} weight="fill" aria-hidden className="translate-x-px" />
            )}
          </Button>
        </span>

        {video.duration ? (
          <Badge
            variant="outline"
            className="absolute right-2 bottom-2 z-10 border-border/35 bg-card/95 font-dotmatrix text-[0.7rem] tracking-wide text-foreground tabular-nums"
          >
            {video.duration}
          </Badge>
        ) : null}

        {progress > 0 ? (
          <Progress
            value={progress}
            aria-label={`${video.title} watched progress`}
            className="absolute inset-x-0 bottom-0 z-10 gap-0"
          >
            <ProgressIndicator className="bg-brand [&>span]:hidden" />
          </Progress>
        ) : null}
      </div>

      <div className="flex min-w-0 flex-col gap-1.5 px-3 py-2.5">
        <p className="truncate text-sm font-normal text-foreground" title={video.title}>
          {video.title}
        </p>
        <p className="truncate font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase tabular-nums">
          {progress > 0 && !watched
            ? `${progress}% WATCHED${video.durationSeconds ? ` · ${formatRemaining(video.durationSeconds, progress)}` : ""}`
            : watched
              ? "FINISHED"
              : (video.meta ?? "NOT STARTED")}
        </p>
        {video.creator ? (
          <span className="flex min-w-0 items-center gap-2">
            <Avatar size="sm" aria-hidden className="shrink-0">
              <AvatarFallback className="font-dotmatrix text-[0.65rem] tracking-wide">
                {video.creatorInitials ?? initialsOf(video.creator)}
              </AvatarFallback>
            </Avatar>
            <span className="min-w-0 flex-1 truncate text-xs font-normal text-muted-foreground">
              {video.creator}
            </span>
          </span>
        ) : null}
      </div>
    </Card>
  )
}

export { VideoCard }
