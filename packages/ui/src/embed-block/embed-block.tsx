import * as React from "react"
import {
  ArrowSquareOutIcon as ArrowSquareOut,
  PauseIcon as Pause,
  PlayIcon as Play,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import type { EmbedBlockAspect, EmbedBlockProps } from "./embed-block.types"
import {
  embedBlockFrameVariants,
  embedBlockVariants,
  type EmbedBlockVariantProps,
} from "./embed-block.variants"

const POSTER_LABELS: Record<EmbedBlockAspect, string> = {
  "16/9": "1920 × 1080 · 16:9",
  "4/3": "1600 × 1200 · 4:3",
  "21/9": "2560 × 1080 · 21:9",
}

function EmbedBlock({
  title = "Embedded media",
  host = "example.com",
  meta,
  provider = "Video",
  posterLabel,
  aspect = "16/9",
  playing: playingProp,
  defaultPlaying = false,
  onPlayingChange,
  href,
  onOpen,
  disabled = false,
  children,
  variant,
  className,
  ...props
}: EmbedBlockProps & EmbedBlockVariantProps) {
  const [internalPlaying, setInternalPlaying] = React.useState(defaultPlaying)
  const [reduceMotion, setReduceMotion] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )

  const playing = playingProp ?? internalPlaying
  const resolvedPosterLabel = posterLabel ?? POSTER_LABELS[aspect]
  const animateDot = playing && !reduceMotion

  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduceMotion(query.matches)
    function onChange(event: MediaQueryListEvent) {
      setReduceMotion(event.matches)
    }
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [])

  function setPlaying(next: boolean) {
    if (playingProp === undefined) setInternalPlaying(next)
    onPlayingChange?.(next)
  }

  function handleTogglePlay() {
    setPlaying(!playing)
  }

  const openLabel = `Open ${title}`

  return (
    <div
      data-slot="embed-block"
      data-playing={playing || undefined}
      data-aspect={aspect}
      className={cn(embedBlockVariants({ variant }), className)}
      {...props}
    >
      <div
        data-slot="embed-block-frame"
        className={cn(embedBlockFrameVariants({ aspect }))}
      >
        {children ? (
          <div className="absolute inset-0 px-3 pt-11 pb-3">{children}</div>
        ) : null}

        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-2.5">
          <Badge
            variant="secondary"
            className="gap-1.5 font-dotmatrix text-[0.65rem] tracking-widest uppercase"
          >
            <span
              aria-hidden
              className={cn(
                "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                playing ? "bg-rx-emerald" : "bg-muted-foreground/60",
                animateDot && "s02-breathe",
              )}
            />
            {provider}
          </Badge>
          <span
            aria-hidden
            className="shrink-0 rounded-md border border-border/35 bg-card px-2 py-1 font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums"
          >
            {aspect.replace("/", ":")}
          </span>
        </div>

        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 px-6 pt-6">
          <Button
            type="button"
            size="icon-lg"
            aria-label={playing ? "Pause embed" : "Play embed"}
            aria-pressed={playing}
            disabled={disabled}
            onClick={handleTogglePlay}
            className={cn(
              "size-12 rounded-full shadow-[var(--shadow-card)] focus-visible:ring-3 focus-visible:ring-ring/50",
              playing && "opacity-90 hover:opacity-100",
            )}
          >
            {playing ? (
              <Pause size={20} weight="light" aria-hidden />
            ) : (
              <Play size={20} weight="fill" aria-hidden />
            )}
          </Button>
          <span
            key={playing ? "playing" : resolvedPosterLabel}
            aria-hidden
            className="s02-reveal font-dotmatrix text-[0.7rem] tracking-widest text-muted-foreground uppercase tabular-nums"
            style={{ animationDuration: "200ms" }}
          >
            {playing ? "Playing" : resolvedPosterLabel}
          </span>
        </div>
      </div>

      <div
        data-slot="embed-block-caption"
        className="flex flex-col gap-2 px-0.5 sm:flex-row sm:items-center"
      >
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-normal text-foreground">
            {title}
          </p>
          <p className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
            {host}
            {meta ? <span> · {meta}</span> : null}
          </p>
        </div>

        {href && !disabled ? (
          <Button
            variant="outline"
            size="sm"
            aria-label={openLabel}
            render={<a href={href} target="_blank" rel="noreferrer" />}
            className="shrink-0 self-start focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 sm:self-center"
          >
            Open
            <ArrowSquareOut size={14} weight="light" aria-hidden />
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-label={openLabel}
            disabled={disabled}
            onClick={() => onOpen?.()}
            className="shrink-0 self-start focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 sm:self-center"
          >
            Open
            <ArrowSquareOut size={14} weight="light" aria-hidden />
          </Button>
        )}
      </div>
    </div>
  )
}

export { EmbedBlock }
