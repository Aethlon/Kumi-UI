import * as React from "react"
import { PauseIcon as Pause, PlayIcon as Play, TrashIcon as Trash } from "@kumi/icons"

import { Button } from "../button/button"
import { LogRow } from "../log-row/log-row"
import { cn } from "@kumi/utils"

import { logStreamVariants, type LogStreamVariantProps } from "./log-stream.variants"
import type { LogStreamProps } from "./log-stream.types"

/*
 * LogStream — a live log surface that follows appended lines. Rows reuse
 * LogRow (the shipped LogViewer is a static snapshot with its own final
 * filter); this component adds the stream chrome: live/paused state,
 * pause toggle and clear. The parent owns the lines and the timer.
 */
function LogStream({
  lines,
  title = "Live log",
  paused,
  defaultPaused = false,
  onPausedChange,
  onClear,
  emptyText = "Waiting for log lines…",
  variant,
  size,
  className,
  ...props
}: LogStreamProps & LogStreamVariantProps) {
  const bodyRef = React.useRef<HTMLDivElement>(null)
  const [internalPaused, setInternalPaused] = React.useState(defaultPaused)
  const isPaused = paused ?? internalPaused

  React.useEffect(() => {
    if (isPaused) return
    const body = bodyRef.current
    if (body) body.scrollTop = body.scrollHeight
  }, [lines, isPaused])

  function togglePaused() {
    const next = !isPaused
    if (paused === undefined) setInternalPaused(next)
    onPausedChange?.(next)
  }

  return (
    <div data-slot="log-stream" data-paused={isPaused || undefined} className={cn(logStreamVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center gap-2 border-b border-border/35 px-3.5 py-2">
        <span
          aria-hidden
          data-live-indicator={isPaused ? "paused" : "live"}
          className={cn("size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", isPaused ? "bg-rx-amber" : "bg-rx-emerald s02-breathe")}
        />
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</p>
        <span className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
          {isPaused ? "Paused" : "Live"}
        </span>
        <span className="hidden shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums sm:inline">
          {lines.length} LINES
        </span>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          aria-pressed={isPaused}
          onClick={togglePaused}
          className="min-h-9 shrink-0 sm:min-h-7"
        >
          {isPaused ? (
            <Play aria-hidden size={14} weight="light" data-icon="inline-start" />
          ) : (
            <Pause aria-hidden size={14} weight="light" data-icon="inline-start" />
          )}
          {isPaused ? "Resume" : "Pause"}
        </Button>
        {onClear ? (
          <button
            type="button"
            aria-label="Clear stream"
            onClick={onClear}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.94] motion-reduce:transition-none sm:size-7"
          >
            <Trash aria-hidden size={14} weight="light" />
          </button>
        ) : null}
      </div>
      <div
        ref={bodyRef}
        data-slot="log-stream-body"
        className="max-h-56 overflow-y-auto overscroll-contain px-1.5 py-2 [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin]"
      >
        <div role="log" aria-label={title} aria-live={isPaused ? "off" : "polite"} className="flex flex-col">
          {lines.map((line) => (
            <LogRow key={line.id} time={line.time} level={line.level} message={line.text} />
          ))}
          {lines.length === 0 ? (
            <p className="s02-pop-in px-2 py-3 font-dotmatrix text-xs text-muted-foreground motion-reduce:animate-none">{emptyText}</p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export { LogStream }
