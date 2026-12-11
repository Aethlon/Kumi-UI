import * as React from "react"
import {
  FilmStripIcon as FilmStrip,
  MinusIcon as Minus,
  PauseIcon as Pause,
  PlayIcon as Play,
  PlusIcon as Plus,
  SkipBackIcon as SkipBack,
  SkipForwardIcon as SkipForward,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Slider } from "../slider/slider"
import type {
  VideoTimelineClip,
  VideoTimelineProps,
  VideoTimelineTrack,
} from "./video-timeline.types"
import {
  videoTimelineClipVariants,
  videoTimelineLaneVariants,
  videoTimelineVariants,
  type VideoTimelineVariantProps,
} from "./video-timeline.variants"

const MIN_ZOOM = 0.5
const MAX_ZOOM = 4
const ZOOM_STEP = 1.5
const MIN_CLIP_SECONDS = 0.5
const PLAY_STEP_SECONDS = 0.25
const PLAY_INTERVAL_MS = 100

/** Base pixels-per-second at zoom 1, per size. Zoom multiplies this. */
const PX_PER_SECOND = { sm: 18, md: 26, lg: 34 } as const

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function firstSliderValue(value: number | readonly number[], fallback: number): number {
  return (Array.isArray(value) ? value[0] : value) ?? fallback
}

function normalizeClip<T extends VideoTimelineClip>(clip: T, duration: number): T {
  const start = clamp(clip.start, 0, duration)
  const end = clamp(Math.max(clip.end, start + MIN_CLIP_SECONDS), 0, duration)
  return { ...clip, start, end: Math.max(end, start) }
}

/** `mm:ss` clock used by ruler labels and the inspector readouts. */
function formatVideoTime(seconds: number): string {
  const total = Math.max(0, Math.floor(seconds))
  const minutes = Math.floor(total / 60)
  const rest = total % 60
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`
}

/** `mm:ss.t` clock used by the live transport readout. */
function formatVideoClock(seconds: number): string {
  const whole = Math.floor(seconds)
  const tenths = Math.floor((seconds - whole) * 10)
  return `${formatVideoTime(seconds)}.${tenths}`
}

/** Labelled tick spacing (seconds) shrinks as zoom grows, so density follows zoom. */
function tickIntervalForZoom(zoom: number): number {
  if (zoom < 0.75) return 10
  if (zoom < 1.5) return 5
  if (zoom < 2.5) return 2
  return 1
}

interface EffectiveClip extends VideoTimelineClip {
  trackId: string
  trackLabel: string
}

function VideoTimeline({
  className,
  variant,
  size = "md",
  title = "Timeline",
  tracks,
  duration: durationProp,
  playheadTime: playheadProp,
  defaultPlayheadTime = 0,
  onPlayheadChange,
  selectedClipId: selectedProp,
  defaultSelectedClipId,
  onClipSelect,
  onTrim,
  zoom: zoomProp,
  defaultZoom = 1,
  onZoomChange,
  disabled = false,
  ...props
}: VideoTimelineProps & VideoTimelineVariantProps) {
  const allClips = React.useMemo(
    () =>
      tracks.flatMap((track) =>
        track.clips.map((clip) => ({ ...clip, trackId: track.id, trackLabel: track.label })),
      ),
    [tracks],
  )

  const duration = React.useMemo(() => {
    if (durationProp !== undefined && durationProp > 0) return durationProp
    const maxEnd = allClips.reduce((max, clip) => Math.max(max, clip.end), 0)
    return maxEnd > 0 ? maxEnd : 30
  }, [durationProp, allClips])

  const [internalTime, setInternalTime] = React.useState(() =>
    clamp(defaultPlayheadTime, 0, duration),
  )
  const playhead = clamp(playheadProp ?? internalTime, 0, duration)
  const playheadRef = React.useRef(playhead)
  playheadRef.current = playhead

  const setPlayhead = React.useCallback(
    (next: number) => {
      const value = clamp(next, 0, duration)
      if (playheadProp === undefined) setInternalTime(value)
      onPlayheadChange?.(value)
      return value
    },
    [duration, onPlayheadChange, playheadProp],
  )

  const [playing, setPlaying] = React.useState(false)

  React.useEffect(() => {
    if (!playing || disabled) return
    const timer = window.setInterval(() => {
      const next = playheadRef.current + PLAY_STEP_SECONDS
      if (next >= duration) {
        setPlayhead(duration)
        setPlaying(false)
      } else {
        setPlayhead(next)
      }
    }, PLAY_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [playing, disabled, duration, setPlayhead])

  const [internalZoom, setInternalZoom] = React.useState(() => clamp(defaultZoom, MIN_ZOOM, MAX_ZOOM))
  const zoom = clamp(zoomProp ?? internalZoom, MIN_ZOOM, MAX_ZOOM)

  const setZoom = React.useCallback(
    (next: number) => {
      const value = clamp(Math.round(next * 100) / 100, MIN_ZOOM, MAX_ZOOM)
      if (zoomProp === undefined) setInternalZoom(value)
      onZoomChange?.(value)
      return value
    },
    [onZoomChange, zoomProp],
  )

  const [trims, setTrims] = React.useState<Record<string, { start: number; end: number }>>({})

  const effectiveClips = React.useMemo(
    () =>
      allClips.map((clip) => {
        const trim = trims[clip.id]
        return trim ? normalizeClip({ ...clip, start: trim.start, end: trim.end }, duration) : normalizeClip(clip, duration)
      }),
    [allClips, trims, duration],
  )

  const [internalSelectedId, setInternalSelectedId] = React.useState<string | null>(
    () => defaultSelectedClipId ?? allClips[0]?.id ?? null,
  )
  const selectedId = selectedProp !== undefined ? selectedProp : internalSelectedId
  const selectedClip = effectiveClips.find((clip) => clip.id === selectedId) ?? null

  const selectClip = React.useCallback(
    (clip: EffectiveClip) => {
      if (disabled) return
      if (selectedProp === undefined) setInternalSelectedId(clip.id)
      onClipSelect?.({
        id: clip.id,
        label: clip.label,
        start: clip.start,
        end: clip.end,
        tone: clip.tone,
        kind: clip.kind,
      })
      setPlayhead(clip.start)
    },
    [disabled, onClipSelect, selectedProp, setPlayhead],
  )

  const trimClip = React.useCallback(
    (clip: EffectiveClip, edge: "in" | "out", value: number) => {
      const start = edge === "in" ? clamp(value, 0, clip.end - MIN_CLIP_SECONDS) : clip.start
      const end = edge === "out" ? clamp(value, clip.start + MIN_CLIP_SECONDS, duration) : clip.end
      setTrims((prev) => ({ ...prev, [clip.id]: { start, end } }))
      onTrim?.(clip.id, start, end)
    },
    [duration, onTrim],
  )

  const pxPerSecond = PX_PER_SECOND[size ?? "md"] * zoom
  const contentWidth = Math.max(320, Math.round(duration * pxPerSecond))
  const playheadLeft = playhead * pxPerSecond

  const tickInterval = tickIntervalForZoom(zoom)
  const minorInterval = tickInterval / 5
  const tickCount = Math.floor(duration / minorInterval)
  const ticks = Array.from({ length: tickCount + 1 }, (_, index) => {
    const time = Math.min(duration, index * minorInterval)
    return { time, labelled: index % 5 === 0 }
  })

  const contentRef = React.useRef<HTMLDivElement>(null)
  const scrubbingRef = React.useRef(false)

  const timeFromPointer = React.useCallback(
    (clientX: number) => {
      const el = contentRef.current
      if (!el) return playheadRef.current
      const rect = el.getBoundingClientRect()
      if (rect.width <= 0) return playheadRef.current
      return clamp(((clientX - rect.left) / rect.width) * duration, 0, duration)
    },
    [duration],
  )

  function onRulerPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (disabled) return
    scrubbingRef.current = true
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      // Pointer capture is a progressive enhancement; drag still scrubs without it.
    }
    setPlaying(false)
    setPlayhead(timeFromPointer(event.clientX))
  }

  function onRulerPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!scrubbingRef.current || disabled) return
    setPlayhead(timeFromPointer(event.clientX))
  }

  function endScrub() {
    scrubbingRef.current = false
  }

  function togglePlay() {
    if (disabled) return
    if (playing) {
      setPlaying(false)
      return
    }
    if (playhead >= duration) setPlayhead(0)
    setPlaying(true)
  }

  const atStart = playhead <= 0
  const atEnd = playhead >= duration

  return (
    <div
      data-slot="video-timeline"
      data-variant={variant ?? "default"}
      data-size={size ?? "md"}
      className={cn(videoTimelineVariants({ variant, size }), className)}
      {...props}
    >
      {/* Transport row */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-sm font-normal text-foreground">
          <FilmStrip size={16} weight="light" aria-hidden />
          {title}
        </span>
        <Badge variant="outline" className="font-dotmatrix tabular-nums">
          <span data-slot="video-timeline-time">
            {formatVideoClock(playhead)} / {formatVideoTime(duration)}
          </span>
        </Badge>
        {playing ? (
          <Badge
            variant="secondary"
            className="s02-overlay-in gap-1.5 font-dotmatrix text-xs uppercase"
          >
            <span
              aria-hidden
              className="size-1.5 shrink-0 rounded-full bg-rx-emerald motion-reduce:animate-none s02-breathe"
            />
            Playing
          </Badge>
        ) : null}
        <span className="flex-1" />
        <div className="flex items-center gap-1">
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            aria-label="Go to start"
            className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9"
            disabled={disabled || atStart}
            onClick={() => {
              setPlaying(false)
              setPlayhead(0)
            }}
          >
            <SkipBack size={16} weight="light" aria-hidden />
          </Button>
          <Button
            type="button"
            size="sm"
            variant="default"
            aria-label={playing ? "Pause" : "Play"}
            className="min-h-11 sm:min-h-9"
            disabled={disabled}
            onClick={togglePlay}
          >
            {playing ? (
              <Pause size={16} weight="light" aria-hidden />
            ) : (
              <Play size={16} weight="light" aria-hidden />
            )}
            {playing ? "Pause" : "Play"}
          </Button>
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            aria-label="Go to end"
            className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9"
            disabled={disabled || atEnd}
            onClick={() => {
              setPlaying(false)
              setPlayhead(duration)
            }}
          >
            <SkipForward size={16} weight="light" aria-hidden />
          </Button>
        </div>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            size="icon-sm"
            variant="secondary"
            aria-label="Zoom out"
            className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9"
            disabled={disabled || zoom <= MIN_ZOOM}
            onClick={() => setZoom(zoom / ZOOM_STEP)}
          >
            <Minus size={16} weight="light" aria-hidden />
          </Button>
          <Badge variant="outline" className="min-w-14 justify-center font-dotmatrix tabular-nums">
            <span data-slot="video-timeline-zoom">{Math.round(zoom * 100)}%</span>
          </Badge>
          <Button
            type="button"
            size="icon-sm"
            variant="secondary"
            aria-label="Zoom in"
            className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9"
            disabled={disabled || zoom >= MAX_ZOOM}
            onClick={() => setZoom(zoom * ZOOM_STEP)}
          >
            <Plus size={16} weight="light" aria-hidden />
          </Button>
        </div>
      </div>

      {/* Scrub slider (keyboard / range path; the ruler drag mirrors it) */}
      <div className="mt-2.5 flex items-center gap-2.5">
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">00:00</span>
        <Slider
          aria-label="Scrub playhead"
          className="min-w-0 flex-1"
          value={[playhead]}
          min={0}
          max={duration}
          step={0.1}
          disabled={disabled}
          onValueChange={(value) => {
            setPlaying(false)
            setPlayhead(firstSliderValue(value, 0))
          }}
        />
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {formatVideoTime(duration)}
        </span>
      </div>

      {/* Timeline canvas: scrolls horizontally inside its own container */}
      <div
        data-slot="video-timeline-scroll"
        className="mt-2.5 max-w-full overflow-x-auto overscroll-x-contain rounded-lg border border-border/35 bg-background/60 pb-1"
      >
        <div ref={contentRef} className="relative" style={{ width: contentWidth }}>
          {/* Ruler */}
          <div
            data-slot="video-timeline-ruler"
            role="presentation"
            aria-hidden="true"
            className={cn(
              "relative h-8 touch-none border-b border-border/35 select-none",
              !disabled && "cursor-ew-resize",
            )}
            onPointerDown={onRulerPointerDown}
            onPointerMove={onRulerPointerMove}
            onPointerUp={endScrub}
            onPointerCancel={endScrub}
          >
            {ticks.map((tick, index) => (
              <span key={index} className="absolute top-0" style={{ left: tick.time * pxPerSecond }}>
                <span
                  className={cn(
                    "block w-px bg-border",
                    tick.labelled ? "mt-4 h-4" : "mt-6 h-2 opacity-60",
                  )}
                />
                {tick.labelled ? (
                  <span
                    data-tick-label=""
                    className="absolute -top-0 left-0.5 font-dotmatrix text-xs text-muted-foreground tabular-nums"
                  >
                    {formatVideoTime(tick.time)}
                  </span>
                ) : null}
              </span>
            ))}
          </div>

          {/* Playhead */}
          <div
            data-slot="video-timeline-playhead"
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-10 w-px bg-brand motion-safe:transition-[left] motion-safe:duration-100 motion-safe:ease-[var(--ease-snappy)]"
            style={{ left: playheadLeft }}
          >
            <span className="absolute top-0 -left-[5px] block size-0 border-x-[6px] border-t-[8px] border-x-transparent border-t-brand" />
          </div>

          {/* Tracks */}
          <div className="space-y-2 p-2">
            {tracks.length === 0 ? (
              <p className="px-1 py-3 text-sm font-normal text-muted-foreground">
                No clips on the timeline yet.
              </p>
            ) : (
              tracks.map((track: VideoTimelineTrack) => (
                <div key={track.id} data-slot="video-timeline-track" data-track-kind={track.kind ?? "video"}>
                  <span className="mb-1 block font-dotmatrix text-xs text-muted-foreground uppercase">
                    {track.label}
                  </span>
                  <div className={videoTimelineLaneVariants({ size })}>
                    {effectiveClips
                      .filter((clip) => clip.trackId === track.id)
                      .map((clip) => {
                        const isSelected = clip.id === selectedId
                        return (
                          <button
                            key={`${track.id}-${clip.id}`}
                            type="button"
                            data-slot="video-timeline-clip"
                            data-clip-id={clip.id}
                            aria-pressed={isSelected}
                            aria-label={`${clip.label}, ${formatVideoTime(clip.start)} to ${formatVideoTime(clip.end)}`}
                            disabled={disabled}
                            className={cn(
                              videoTimelineClipVariants({ tone: clip.tone ?? "brand", selected: isSelected }),
                            )}
                            style={{
                              left: clip.start * pxPerSecond,
                              width: Math.max(24, (clip.end - clip.start) * pxPerSecond),
                            }}
                            onClick={() => selectClip(clip)}
                          >
                            {isSelected ? (
                              <>
                                <span
                                  data-handle="in"
                                  aria-hidden="true"
                                  className="absolute inset-y-0 left-0 w-1.5 rounded-l-md bg-foreground/70"
                                />
                                <span
                                  data-handle="out"
                                  aria-hidden="true"
                                  className="absolute inset-y-0 right-0 w-1.5 rounded-r-md bg-foreground/70"
                                />
                              </>
                            ) : null}
                            <span className="min-w-0 truncate pl-1">{clip.label}</span>
                          </button>
                        )
                      })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Selected clip inspector: in/out handles as sliders */}
      {selectedClip ? (
        <div
          key={selectedClip.id}
          data-slot="video-timeline-inspector"
          className="mt-2.5 rounded-lg border border-border/35 bg-muted/40 p-2.5 motion-safe:s02-dialog-in"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-normal text-foreground">{selectedClip.label}</span>
            <Badge variant="outline" className="font-dotmatrix text-xs uppercase">
              {selectedClip.trackLabel}
            </Badge>
            <span data-slot="video-timeline-range" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
              in {formatVideoTime(selectedClip.start)} · out {formatVideoTime(selectedClip.end)}
            </span>
            <span className="flex-1" />
            <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
              {(selectedClip.end - selectedClip.start).toFixed(1)}s
            </span>
          </div>
          <div className="mt-2 grid gap-2">
            <div className="flex items-center gap-2.5">
              <span className="w-16 shrink-0 text-xs font-normal text-muted-foreground">In point</span>
              <Slider
                aria-label={`In point for ${selectedClip.label}`}
                className="min-w-0 flex-1"
                value={[selectedClip.start]}
                min={0}
                max={duration}
                step={0.5}
                disabled={disabled}
                onValueChange={(value) =>
                  trimClip(selectedClip, "in", firstSliderValue(value, selectedClip.start))
                }
              />
              <span className="w-12 shrink-0 text-right font-dotmatrix text-xs text-muted-foreground tabular-nums">
                {formatVideoTime(selectedClip.start)}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-16 shrink-0 text-xs font-normal text-muted-foreground">Out point</span>
              <Slider
                aria-label={`Out point for ${selectedClip.label}`}
                className="min-w-0 flex-1"
                value={[selectedClip.end]}
                min={0}
                max={duration}
                step={0.5}
                disabled={disabled}
                onValueChange={(value) =>
                  trimClip(selectedClip, "out", firstSliderValue(value, selectedClip.end))
                }
              />
              <span className="w-12 shrink-0 text-right font-dotmatrix text-xs text-muted-foreground tabular-nums">
                {formatVideoTime(selectedClip.end)}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <p className="mt-2.5 text-xs font-normal text-muted-foreground">
          Select a clip to trim its in and out points.
        </p>
      )}
    </div>
  )
}

export { VideoTimeline }
