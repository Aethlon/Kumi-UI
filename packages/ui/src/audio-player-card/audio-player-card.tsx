import * as React from "react"
import {
  ListIcon as ListBullets,
  MusicNoteIcon as MusicNote,
  PauseIcon as Pause,
  PlayIcon as Play,
  SkipBackIcon as SkipBack,
  SkipForwardIcon as SkipForward,
  SpeakerHighIcon as SpeakerHigh,
  SpeakerLowIcon as SpeakerLow,
  SpeakerSlashIcon as SpeakerSlash,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Slider } from "../slider/slider"
import { Switch } from "../switch/switch"
import { audioPlayerCardVariants, type AudioPlayerCardVariantProps } from "./audio-player-card.variants"
import type { AudioPlayerCardProps, AudioPlayerTrack } from "./audio-player-card.types"

const DEFAULT_TRACKS: AudioPlayerTrack[] = [
  { id: "night-drive", title: "Night Drive", artist: "The North Loop", album: "Signals", duration: 214 },
  { id: "half-light", title: "Half Light", artist: "June Park", album: "Signals", duration: 187 },
  { id: "static-bloom", title: "Static Bloom", artist: "Fern & Co", album: "Greenhouse", duration: 243 },
]

function clamp(value: number, min: number, max: number) {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, value))
}

function formatTime(totalSeconds: number) {
  const seconds = Math.max(0, Math.floor(totalSeconds))
  const minutes = Math.floor(seconds / 60)
  const rest = seconds % 60
  return `${minutes}:${String(rest).padStart(2, "0")}`
}

function sliderValue(value: number | readonly number[]) {
  return Array.isArray(value) ? (value[0] ?? 0) : value
}

function AudioPlayerCard({
  className,
  variant = "default",
  size = "md",
  tracks = DEFAULT_TRACKS,
  trackIndex: trackIndexProp,
  defaultTrackIndex = 0,
  onTrackIndexChange,
  playing: playingProp,
  defaultPlaying = false,
  onPlayingChange,
  position: positionProp,
  defaultPosition = 0,
  onPositionChange,
  volume: volumeProp,
  defaultVolume = 70,
  onVolumeChange,
  queueOpen: queueOpenProp,
  defaultQueueOpen = false,
  onQueueOpenChange,
  disabled = false,
  children,
  ...props
}: AudioPlayerCardProps & AudioPlayerCardVariantProps) {
  const trackCount = tracks.length
  const clampIndex = React.useCallback(
    (index: number) => (trackCount === 0 ? 0 : clamp(index, 0, trackCount - 1)),
    [trackCount],
  )

  const [internalIndex, setInternalIndex] = React.useState(() =>
    trackCount === 0 ? 0 : clamp(defaultTrackIndex, 0, trackCount - 1),
  )
  const [internalPlaying, setInternalPlaying] = React.useState(defaultPlaying)
  const [internalPosition, setInternalPosition] = React.useState(defaultPosition)
  const [internalVolume, setInternalVolume] = React.useState(() => clamp(defaultVolume, 0, 100))
  const [internalQueueOpen, setInternalQueueOpen] = React.useState(defaultQueueOpen)

  const currentIndex = clampIndex(trackIndexProp ?? internalIndex)
  const currentTrack = tracks[currentIndex]
  const duration = currentTrack?.duration ?? 0
  const isPlaying = playingProp ?? internalPlaying
  const currentPosition = clamp(positionProp ?? internalPosition, 0, Math.max(duration, 0))
  const currentVolume = clamp(volumeProp ?? internalVolume, 0, 100)
  const isQueueOpen = queueOpenProp ?? internalQueueOpen
  const queueLabelId = React.useId().replace(/:/g, "")

  const setPlaying = React.useCallback(
    (next: boolean) => {
      setInternalPlaying(next)
      onPlayingChange?.(next)
    },
    [onPlayingChange],
  )
  const setPosition = React.useCallback(
    (next: number) => {
      const clamped = clamp(next, 0, Math.max(duration, 0))
      setInternalPosition(clamped)
      onPositionChange?.(clamped)
    },
    [duration, onPositionChange],
  )
  const goToTrack = React.useCallback(
    (nextIndex: number, autoplay?: boolean) => {
      const clamped = clampIndex(nextIndex)
      setInternalIndex(clamped)
      onTrackIndexChange?.(clamped, tracks[clamped])
      setInternalPosition(0)
      onPositionChange?.(0)
      if (autoplay !== undefined) {
        setInternalPlaying(autoplay)
        onPlayingChange?.(autoplay)
      }
    },
    [clampIndex, onPlayingChange, onPositionChange, onTrackIndexChange, tracks],
  )
  const setVolume = React.useCallback(
    (next: number) => {
      const clamped = clamp(next, 0, 100)
      setInternalVolume(clamped)
      onVolumeChange?.(clamped)
    },
    [onVolumeChange],
  )
  const setQueueOpen = React.useCallback(
    (next: boolean) => {
      setInternalQueueOpen(next)
      onQueueOpenChange?.(next)
    },
    [onQueueOpenChange],
  )

  // Staged queue reveal: the panel mounts on open, and on close it plays the
  // faster exit before unmounting (OVERLAY-INTERACTION §6 tiers, menu panel).
  const [queueMounted, setQueueMounted] = React.useState(isQueueOpen)
  const [queueLeaving, setQueueLeaving] = React.useState(false)
  React.useEffect(() => {
    if (isQueueOpen) {
      setQueueMounted(true)
      setQueueLeaving(false)
      return undefined
    }
    setQueueLeaving(true)
    const timer = window.setTimeout(() => setQueueMounted(false), 180)
    return () => window.clearTimeout(timer)
  }, [isQueueOpen])

  // Simulated playback only: advance the playhead one second at a time
  // while "playing"; reaching the end moves to the next track or stops.
  React.useEffect(() => {
    if (!isPlaying || disabled || !currentTrack) return undefined
    const timer = window.setInterval(() => {
      if (currentPosition + 1 >= duration) {
        if (currentIndex < tracks.length - 1) {
          goToTrack(currentIndex + 1)
        } else {
          setPosition(duration)
          setPlaying(false)
        }
      } else {
        setPosition(currentPosition + 1)
      }
    }, 1000)
    return () => window.clearInterval(timer)
  }, [
    currentIndex,
    currentPosition,
    currentTrack,
    disabled,
    duration,
    goToTrack,
    isPlaying,
    setPlaying,
    setPosition,
    tracks.length,
  ])

  const canPlay = !disabled && Boolean(currentTrack)
  const artworkClass =
    size === "sm" ? "size-10" : size === "lg" ? "size-14" : "size-12"
  const VolumeIcon = currentVolume === 0 ? SpeakerSlash : currentVolume < 50 ? SpeakerLow : SpeakerHigh

  return (
    <div
      data-slot="audio-player-card"
      aria-label="Audio player"
      className={cn(audioPlayerCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div
          data-slot="audio-player-card-artwork"
          className={cn(
            "relative shrink-0 overflow-hidden rounded-lg border border-border/35 bg-muted",
            artworkClass,
          )}
        >
          {currentTrack?.artworkSrc ? (
            <img
              src={currentTrack.artworkSrc}
              alt={currentTrack.artworkAlt ?? ""}
              className="size-full object-cover"
            />
          ) : (
            <span className="flex size-full items-center justify-center">
              <MusicNote
                size={20}
                weight="light"
                aria-hidden
                className={isPlaying ? "text-brand" : "text-muted-foreground"}
              />
            </span>
          )}
          {isPlaying ? (
            <span aria-hidden className="absolute right-1.5 bottom-1.5 flex items-end gap-0.5">
              {[0, 1, 2].map((bar) => (
                <span
                  key={bar}
                  className="s02-breathe w-0.5 rounded-full bg-brand"
                  style={{ height: "0.5rem", animationDelay: `${bar * 140}ms` }}
                />
              ))}
            </span>
          ) : null}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-normal text-foreground">
            {currentTrack?.title ?? "No track selected"}
          </p>
          <p className="truncate text-xs font-normal text-muted-foreground">
            {currentTrack
              ? [currentTrack.artist, currentTrack.album].filter(Boolean).join(" · ")
              : "Add a track to the queue"}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <Badge variant={isPlaying ? "default" : "outline"}>{isPlaying ? "Playing" : "Paused"}</Badge>
          <span className="font-dotmatrix text-xs text-muted-foreground">
            {trackCount === 0
              ? "00 / 00"
              : `${String(currentIndex + 1).padStart(2, "0")} / ${String(trackCount).padStart(2, "0")}`}
          </span>
        </div>
      </div>

      <div className="grid gap-1.5">
        <Slider
          value={[currentPosition]}
          min={0}
          max={Math.max(duration, 1)}
          step={1}
          disabled={disabled || !currentTrack}
          aria-label="Seek"
          onValueChange={(value) => setPosition(sliderValue(value))}
        />
        <div className="flex items-center justify-between font-dotmatrix text-xs text-muted-foreground">
          <span aria-label={`Elapsed ${formatTime(currentPosition)}`}>{formatTime(currentPosition)}</span>
          <span aria-label={`Remaining ${formatTime(Math.max(duration - currentPosition, 0))}`}>
            -{formatTime(Math.max(duration - currentPosition, 0))}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Previous track"
          disabled={disabled || currentIndex === 0}
          onClick={() => goToTrack(currentIndex - 1)}
          className="min-h-11 min-w-11 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <SkipBack size={16} weight="light" aria-hidden />
        </Button>
        <Button
          type="button"
          size="icon-lg"
          aria-label={isPlaying ? "Pause" : "Play"}
          disabled={!canPlay}
          onClick={() => setPlaying(!isPlaying)}
          className="min-h-11 min-w-11 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {isPlaying ? (
            <Pause size={16} weight="light" aria-hidden />
          ) : (
            <Play size={16} weight="light" aria-hidden />
          )}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Next track"
          disabled={disabled || currentIndex >= trackCount - 1}
          onClick={() => goToTrack(currentIndex + 1)}
          className="min-h-11 min-w-11 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <SkipForward size={16} weight="light" aria-hidden />
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-border/35 pt-3">
        <div className="flex min-h-11 items-center gap-2">
          <ListBullets size={16} weight="light" aria-hidden className="text-muted-foreground" />
          <Switch
            size="sm"
            checked={isQueueOpen}
            disabled={disabled}
            aria-labelledby={queueLabelId}
            onCheckedChange={(checked) => setQueueOpen(checked === true)}
          />
          <span id={queueLabelId} className="text-xs font-normal text-foreground">
            Queue
          </span>
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
          <VolumeIcon size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <Slider
            value={[currentVolume]}
            min={0}
            max={100}
            step={1}
            disabled={disabled}
            aria-label="Volume"
            className="w-20 shrink-0 sm:w-24"
            onValueChange={(value) => setVolume(sliderValue(value))}
          />
          <span className="w-9 shrink-0 text-right font-dotmatrix text-xs text-muted-foreground">
            {Math.round(currentVolume)}%
          </span>
        </div>
      </div>

      {queueMounted ? (
        <ul
          data-slot="audio-player-card-queue"
          data-state={queueLeaving ? "closing" : "open"}
          aria-label="Queue"
          className={cn(
            "flex flex-col gap-1 border-t border-border/35 pt-3",
            queueLeaving ? "s02-menu-out" : "s02-menu-in",
          )}
        >
          {tracks.length === 0 ? (
            <li className="px-2 py-1.5 text-xs font-normal text-muted-foreground">Queue is empty</li>
          ) : (
            tracks.map((track, index) => {
              const isCurrent = index === currentIndex
              return (
                <li key={track.id}>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    disabled={disabled}
                    aria-current={isCurrent ? "true" : undefined}
                    aria-label={`Play ${track.title} by ${track.artist}`}
                    onClick={() => goToTrack(index, true)}
                    className={cn(
                      "h-auto min-h-11 w-full justify-between gap-3 rounded-lg px-2.5 py-2 text-left whitespace-normal focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99]",
                      isCurrent ? "bg-accent text-accent-foreground" : "text-foreground hover:bg-accent/70 focus-visible:bg-accent/70",
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span className="font-dotmatrix text-xs text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-normal">{track.title}</span>
                        <span className="block truncate text-xs font-normal text-muted-foreground">
                          {track.artist}
                        </span>
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2">
                      {isCurrent ? <Badge variant="secondary">Now</Badge> : null}
                      <span className="font-dotmatrix text-xs text-muted-foreground">
                        {formatTime(track.duration)}
                      </span>
                    </span>
                  </Button>
                </li>
              )
            })
          )}
        </ul>
      ) : null}

      {children}
    </div>
  )
}

export { AudioPlayerCard }
