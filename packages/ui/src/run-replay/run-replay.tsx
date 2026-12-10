import * as React from "react"
import { ClockCounterClockwise, Pause, Play, SkipBack } from "@phosphor-icons/react"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { AgentStatusPill, AgentSurfaceHeader } from "../agent-ui"
import { cn } from "@kumi/utils"
import { runReplayVariants, type RunReplayVariantProps } from "./run-replay.variants"
import type { RunReplayProps } from "./run-replay.types"

function formatTime(totalSeconds: number) {
  const safe = Math.max(0, Math.round(totalSeconds))
  const minutes = Math.floor(safe / 60)
  const seconds = safe % 60
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}

function RunReplay({
  durationSeconds = 90,
  initialPosition = 0,
  markers = [],
  title = "Run replay",
  subtitle,
  onScrub,
  onPlayingChange,
  className,
  variant,
  size,
  ...props
}: RunReplayProps & RunReplayVariantProps) {
  const duration = Math.max(1, Math.round(durationSeconds))
  const clamp = React.useCallback(
    (next: number) => Math.min(duration, Math.max(0, Math.round(next))),
    [duration],
  )
  const [position, setPosition] = React.useState(() => clamp(initialPosition))
  const [playing, setPlaying] = React.useState(false)

  const setPlayingState = React.useCallback(
    (next: boolean) => {
      setPlaying(next)
      onPlayingChange?.(next)
    },
    [onPlayingChange],
  )

  React.useEffect(() => {
    if (!playing) return
    // Playback only ever starts from an explicit Play press — never autoplayed —
    // so it stays within reduced-motion expectations.
    const timer = window.setInterval(() => {
      setPosition((current) => {
        const next = current + 1
        if (next >= duration) {
          window.clearInterval(timer)
          setPlayingState(false)
          return duration
        }
        return next
      })
    }, 500)
    return () => window.clearInterval(timer)
  }, [playing, duration, setPlayingState])

  function scrub(next: number) {
    const clamped = clamp(next)
    setPosition(clamped)
    onScrub?.(clamped)
  }

  function togglePlay() {
    if (playing) {
      setPlayingState(false)
      return
    }
    if (position >= duration) scrub(0)
    setPlayingState(true)
  }

  return (
    <section
      data-slot="run-replay"
      data-playing={playing}
      aria-label={title}
      className={cn(runReplayVariants({ variant, size }), className)}
      {...props}
    >
      <AgentSurfaceHeader
        icon={<ClockCounterClockwise size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={<AgentStatusPill status={playing ? "running" : "paused"} label={playing ? "Playing" : "Paused"} />}
      />

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <p aria-live="polite" className="font-dotmatrix text-sm text-foreground tabular-nums">
          {formatTime(position)}
          <span className="text-muted-foreground"> / {formatTime(duration)}</span>
        </p>
        <Badge variant="outline" className="font-dotmatrix text-[0.65rem] tabular-nums">
          {Math.round((position / duration) * 100)}%
        </Badge>
      </div>

      <div className="flex min-w-0 items-center gap-2">
        <Button
          type="button"
          size="icon-sm"
          variant="ghost"
          aria-label="Back to start"
          disabled={position === 0}
          onClick={() => scrub(0)}
          className="min-h-9 sm:min-h-7"
        >
          <SkipBack size={15} weight="light" aria-hidden />
        </Button>
        <Button
          type="button"
          size="sm"
          aria-label={playing ? "Pause replay" : "Play replay"}
          aria-pressed={playing}
          onClick={togglePlay}
          className="min-h-9 gap-1.5 sm:min-h-7"
        >
          {playing ? (
            <Pause size={13} weight="light" aria-hidden />
          ) : (
            <Play size={13} weight="fill" aria-hidden />
          )}
          {playing ? "Pause" : "Play"}
        </Button>
        <input
          type="range"
          aria-label="Replay position"
          min={0}
          max={duration}
          step={1}
          value={position}
          onChange={(event) => scrub(Number(event.target.value))}
          className="min-h-9 min-w-0 flex-1 cursor-pointer accent-[var(--brand)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-7"
        />
      </div>

      {markers.length > 0 ? (
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Replay markers">
          {markers.map((marker, index) => {
            const at = clamp(marker.at)
            return (
              <Button
                key={marker.id ?? `${marker.label}-${index}`}
                type="button"
                size="xs"
                variant={position === at ? "secondary" : "ghost"}
                aria-pressed={position === at}
                onClick={() => scrub(at)}
                className="font-dotmatrix text-[0.62rem] tabular-nums"
              >
                {formatTime(at)} · {marker.label}
              </Button>
            )
          })}
        </div>
      ) : null}
    </section>
  )
}

export { RunReplay }
