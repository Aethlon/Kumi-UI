import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  ChevronLeftIcon as CaretLeft,
  ChevronRightIcon as CaretRight,
  PauseIcon as Pause,
  PlayIcon as Play,
  SkipBackIcon as SkipBack,
  SkipForwardIcon as SkipForward,
} from "@kumi/icons"

import { AgentSurface, AgentSurfaceHeader } from "../agent-ui"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import { rewindControlsVariants } from "./rewind-controls.variants"
import type { RewindControlsProps } from "./rewind-controls.types"

function RewindControls({
  steps,
  title = "Rewind",
  value,
  defaultValue,
  onChange,
  onRewind,
  disabled = false,
  density = "comfortable",
  className,
}: RewindControlsProps) {
  const controlled = value !== undefined
  const last = Math.max(0, steps.length - 1)
  const [internal, setInternal] = React.useState(() =>
    Math.min(Math.max(0, defaultValue ?? last), last),
  )
  const [playing, setPlaying] = React.useState(false)
  const [rewound, setRewound] = React.useState(false)
  const index = Math.min(Math.max(0, controlled ? value : internal), last)
  const current = steps[index]

  const go = React.useCallback((next: number) => {
    const clamped = Math.min(Math.max(0, next), last)
    if (!controlled) setInternal(clamped)
    setRewound(false)
    const step = steps[clamped]
    if (step) onChange?.(clamped, step)
  }, [controlled, last, onChange, steps])

  React.useEffect(() => {
    if (!playing) return
    if (index >= last) { setPlaying(false); return }
    const timer = window.setTimeout(() => go(index + 1), 650)
    return () => window.clearTimeout(timer)
  }, [playing, index, last, go])

  const percent = steps.length <= 1 ? 100 : Math.round((index / last) * 100)
  const atStart = index <= 0
  const atEnd = index >= last

  return (
    <AgentSurface
      data-slot="rewind-controls"
      data-state={playing ? "playing" : "paused"}
      data-rewound={rewound || undefined}
      aria-label={title}
      className={cn(rewindControlsVariants({ density }), className)}
    >
      <AgentSurfaceHeader
        icon={<ArrowCounterClockwise size={16} weight="light" aria-hidden className="text-foreground" />}
        title={title}
        right={<span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">{steps.length ? `${index + 1} / ${steps.length}` : "0 / 0"}</span>}
      />
      {steps.length === 0 || !current ? (
        <p className="s02-reveal rounded-lg bg-muted/40 px-3 py-6 text-center text-sm font-normal text-muted-foreground motion-reduce:animate-none">
          No steps to rewind through yet.
        </p>
      ) : (
        <>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <p aria-live="polite" className="min-w-0 text-sm font-normal text-foreground">
              <span key={index} className="s02-pop-in inline-block motion-reduce:animate-none">{current.label}</span>
            </p>
            <p className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              STEP {index + 1} · {current.time}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="rewind-scrubber" className="sr-only">Scrub through run steps</label>
            <input
              id="rewind-scrubber"
              type="range"
              min={0}
              max={last}
              step={1}
              value={index}
              disabled={disabled || steps.length <= 1}
              onChange={(e) => go(Number(e.target.value))}
              className="h-11 w-full min-w-0 cursor-pointer accent-brand outline-none transition-[accent-color,opacity] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50 sm:h-6"
            />
            <div className="flex items-center justify-between" aria-hidden>
              {steps.map((step, i) => (
                <span
                  key={step.id}
                  className={cn(
                    "size-2 rounded-full transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)]",
                    i === index ? "scale-125 bg-brand" : i < index ? "bg-rx-emerald/70" : "bg-border",
                  )}
                />
              ))}
            </div>
          </div>
          <Progress value={percent} aria-label={`${percent}% through the run`} />
          <div className="flex flex-wrap items-center gap-1.5">
            <Button variant="ghost" size="icon-sm" aria-label="Step to start" disabled={disabled || atStart} onClick={() => go(0)} className="size-11 sm:size-7">
              <SkipBack size={16} weight="light" aria-hidden />
            </Button>
            <Button variant="secondary" size="sm" aria-label="Step back" disabled={disabled || atStart} onClick={() => go(index - 1)} className="min-h-11 gap-1 sm:min-h-7">
              <CaretLeft size={12} weight="light" aria-hidden />Back
            </Button>
            <Button variant="secondary" size="icon-sm" aria-label={playing ? "Pause" : "Play"} disabled={disabled || (atEnd && !playing)} onClick={() => setPlaying((p) => !p)} className="size-11 sm:size-7">
              <span key={playing ? "pause" : "play"} className="s02-pop-in inline-flex motion-reduce:animate-none">
                {playing ? <Pause size={16} weight="light" aria-hidden /> : <Play size={16} weight="light" aria-hidden />}
              </span>
            </Button>
            <Button variant="secondary" size="sm" aria-label="Step forward" disabled={disabled || atEnd} onClick={() => go(index + 1)} className="min-h-11 gap-1 sm:min-h-7">
              Forward<CaretRight size={12} weight="light" aria-hidden />
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Step to end" disabled={disabled || atEnd} onClick={() => go(last)} className="size-11 sm:size-7">
              <SkipForward size={16} weight="light" aria-hidden />
            </Button>
            <Button
              size="sm"
              className="ml-auto min-h-11 gap-1 active:scale-[0.98] sm:min-h-7"
              disabled={disabled}
              onClick={() => { setRewound(true); onRewind?.(index, current) }}
            >
              <ArrowCounterClockwise size={12} weight="light" aria-hidden />Rewind here
            </Button>
          </div>
          <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
            <span
              key={`${rewound}-${index}`}
              className={cn(
                "s02-pop-in inline-block motion-reduce:animate-none",
                rewound && "text-rx-emerald",
              )}
            >
              {rewound ? `Rewound to ${current.id} · ${current.label}` : `Inspecting step ${index + 1} of ${steps.length}`}
            </span>
          </p>
        </>
      )}
    </AgentSurface>
  )
}

export { RewindControls }
