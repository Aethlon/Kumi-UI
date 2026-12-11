import * as React from "react"
import {
  FastForwardIcon as FastForward,
  PauseIcon as Pause,
  PlayIcon as Play,
  RewindIcon as Rewind,
  SkipBackIcon as SkipBack,
  SkipForwardIcon as SkipForward,
  SpeakerHighIcon as SpeakerHigh,
  SpeakerLowIcon as SpeakerLow,
  SpeakerSlashIcon as SpeakerSlash,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Slider } from "../slider/slider"
import { mediaPlayerBarVariants, type MediaPlayerBarVariantProps } from "./media-player-bar.variants"
import type { MediaPlayerBarProps } from "./media-player-bar.types"

function clamp(value: number, min: number, max: number) {
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min
}

function formatTime(totalSeconds: number) {
  const seconds = Math.max(0, Math.floor(totalSeconds))
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`
}

function sliderValue(value: number | readonly number[]) {
  return Array.isArray(value) ? (value[0] ?? 0) : value
}

function MediaPlayerBar({
  className,
  variant = "default",
  size = "md",
  title = "Untitled media",
  subtitle,
  duration = 214,
  position: positionProp,
  defaultPosition = 0,
  onPositionChange,
  playing: playingProp,
  defaultPlaying = false,
  onPlayingChange,
  volume: volumeProp,
  defaultVolume = 70,
  onVolumeChange,
  muted: mutedProp,
  defaultMuted = false,
  onMutedChange,
  onPrevious,
  onNext,
  showVolume = true,
  disabled = false,
  children,
  ...props
}: MediaPlayerBarProps & MediaPlayerBarVariantProps) {
  const [internalPosition, setInternalPosition] = React.useState(defaultPosition)
  const [internalPlaying, setInternalPlaying] = React.useState(defaultPlaying)
  const [internalVolume, setInternalVolume] = React.useState(() => clamp(defaultVolume, 0, 100))
  const [internalMuted, setInternalMuted] = React.useState(defaultMuted)

  const safeDuration = Math.max(0, duration)
  const position = clamp(positionProp ?? internalPosition, 0, Math.max(safeDuration, 0))
  const playing = playingProp ?? internalPlaying
  const volume = clamp(volumeProp ?? internalVolume, 0, 100)
  const muted = mutedProp ?? internalMuted

  const setPosition = React.useCallback(
    (next: number) => {
      const clamped = clamp(next, 0, Math.max(safeDuration, 0))
      setInternalPosition(clamped)
      onPositionChange?.(clamped)
    },
    [safeDuration, onPositionChange],
  )

  const setPlaying = React.useCallback(
    (next: boolean) => {
      setInternalPlaying(next)
      onPlayingChange?.(next)
    },
    [onPlayingChange],
  )

  const setVolume = (next: number) => {
    const clamped = clamp(next, 0, 100)
    setInternalVolume(clamped)
    onVolumeChange?.(clamped)
    if (clamped > 0 && muted) {
      setInternalMuted(false)
      onMutedChange?.(false)
    }
  }

  const setMuted = (next: boolean) => {
    setInternalMuted(next)
    onMutedChange?.(next)
  }

  // Simulated playback: advance one second at a time while playing.
  React.useEffect(() => {
    if (!playing || disabled) return undefined
    const timer = window.setInterval(() => {
      if (position + 1 >= safeDuration) {
        setPosition(safeDuration)
        setPlaying(false)
      } else {
        setPosition(position + 1)
      }
    }, 1000)
    return () => window.clearInterval(timer)
  }, [playing, disabled, position, safeDuration, setPlaying, setPosition])

  const VolumeIcon = muted || volume === 0 ? SpeakerSlash : volume < 50 ? SpeakerLow : SpeakerHigh
  const canSeek = !disabled && safeDuration > 0

  return (
    <div
      data-slot="media-player-bar"
      data-playing={playing || undefined}
      aria-label="Media player"
      className={cn(mediaPlayerBarVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          {subtitle ? <p className="truncate text-xs font-normal text-muted-foreground">{subtitle}</p> : null}
        </div>
        <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {formatTime(position)} / {formatTime(safeDuration)}
        </p>
      </div>

      <div className="flex min-w-0 items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Previous"
          disabled={disabled}
          onClick={() => {
            if (onPrevious) onPrevious()
            else setPosition(0)
          }}
        >
          <SkipBack size={16} weight="light" aria-hidden />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Back 10 seconds"
          disabled={!canSeek}
          onClick={() => setPosition(position - 10)}
        >
          <Rewind size={16} weight="light" aria-hidden />
        </Button>
        <Button
          type="button"
          size="icon-lg"
          aria-label={playing ? "Pause" : "Play"}
          disabled={disabled}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <Pause size={16} weight="light" aria-hidden /> : <Play size={16} weight="light" aria-hidden />}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Forward 10 seconds"
          disabled={!canSeek}
          onClick={() => setPosition(position + 10)}
        >
          <FastForward size={16} weight="light" aria-hidden />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Next"
          disabled={disabled}
          onClick={() => {
            if (onNext) onNext()
            else setPosition(safeDuration)
          }}
        >
          <SkipForward size={16} weight="light" aria-hidden />
        </Button>

        <div className="min-w-0 flex-1 px-1">
          <Slider
            value={[position]}
            min={0}
            max={Math.max(safeDuration, 1)}
            step={1}
            disabled={!canSeek}
            aria-label="Seek"
            onValueChange={(value) => setPosition(sliderValue(value))}
          />
        </div>

        {showVolume ? (
          <div className="flex shrink-0 items-center gap-1.5">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={muted ? "Unmute" : "Mute"}
              aria-pressed={muted || undefined}
              disabled={disabled}
              onClick={() => setMuted(!muted)}
            >
              <VolumeIcon size={16} weight="light" aria-hidden />
            </Button>
            <Slider
              value={[muted ? 0 : volume]}
              min={0}
              max={100}
              step={1}
              disabled={disabled}
              aria-label="Volume"
              className="hidden w-20 min-[520px]:block"
              onValueChange={(value) => setVolume(sliderValue(value))}
            />
            <span className="hidden w-9 shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums min-[520px]:block">
              {muted ? "0%" : `${Math.round(volume)}%`}
            </span>
          </div>
        ) : null}
      </div>

      <div className="flex items-center justify-between font-dotmatrix text-xs text-muted-foreground tabular-nums">
        <span aria-label={`Elapsed ${formatTime(position)}`}>{formatTime(position)}</span>
        <span aria-hidden className="inline-flex items-center gap-1.5">
          <span
            className={cn(
              "size-1.5 rounded-full bg-brand transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              playing ? "s02-breathe opacity-100" : "opacity-35",
            )}
          />
          {playing ? "PLAYING" : "PAUSED"}
        </span>
        <span aria-label={`Remaining ${formatTime(Math.max(safeDuration - position, 0))}`}>
          -{formatTime(Math.max(safeDuration - position, 0))}
        </span>
      </div>

      {children}
    </div>
  )
}

export { MediaPlayerBar }
