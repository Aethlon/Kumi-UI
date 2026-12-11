import * as React from "react"
import {
  CircleCheckIcon as CheckCircle,
  InfoIcon as Info,
  ZapIcon as Lightning,
  PauseIcon as Pause,
  PlayIcon as Play,
  TriangleAlertIcon as Warning,
  OctagonXIcon as XCircle,
} from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"
import { useReducedMotion } from "motion/react"

import { Button } from "../button/button"
import { cn } from "@kumi/utils"

const eventStreamVariants = cva(
  "flex w-full max-w-xl flex-col rounded-2xl border border-border/35 bg-card text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      density: {
        comfortable: "gap-3 p-4",
        compact: "gap-2.5 p-3",
      },
    },
    defaultVariants: { density: "comfortable" },
  },
)

export type EventStreamKind = "info" | "success" | "warning" | "error" | "event"

export interface StreamEvent {
  id: string
  title: string
  time: string
  kind?: EventStreamKind
  source?: string
}

export interface EventStreamProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue">,
    VariantProps<typeof eventStreamVariants> {
  events?: StreamEvent[]
  defaultEvents?: StreamEvent[]
  sampleEvents?: StreamEvent[]
  autoAppend?: boolean
  intervalMs?: number
  title?: string
  maxItems?: number
  onClear?: () => void
  className?: string
}

const KIND_DOT: Record<EventStreamKind, string> = {
  info: "bg-rx-sky",
  success: "bg-rx-emerald",
  warning: "bg-rx-amber",
  error: "bg-rx-rose",
  event: "bg-brand",
}

function KindGlyph({ kind }: { kind: EventStreamKind }) {
  switch (kind) {
    case "success":
      return <CheckCircle size={14} weight="light" aria-hidden className="text-rx-emerald" />
    case "warning":
      return <Warning size={14} weight="light" aria-hidden className="text-rx-amber" />
    case "error":
      return <XCircle size={14} weight="light" aria-hidden className="text-rx-rose" />
    case "event":
      return <Lightning size={14} weight="light" aria-hidden className="text-brand" />
    default:
      return <Info size={14} weight="light" aria-hidden className="text-rx-sky" />
  }
}

function EventStream({
  events: controlledEvents,
  defaultEvents = [],
  sampleEvents = [],
  autoAppend = false,
  intervalMs = 2600,
  title = "Live events",
  maxItems = 40,
  onClear,
  density,
  className,
  ...props
}: EventStreamProps) {
  const [internal, setInternal] = React.useState<StreamEvent[]>(defaultEvents)
  const [paused, setPaused] = React.useState(false)
  const [emitIndex, setEmitIndex] = React.useState(0)
  const reduceMotion = useReducedMotion()
  const listRef = React.useRef<HTMLUListElement>(null)

  const events = controlledEvents ?? internal
  const controlled = controlledEvents !== undefined
  const canEmit = !controlled && sampleEvents.length > 0
  const live = autoAppend && !paused && !reduceMotion

  React.useEffect(() => {
    const list = listRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [events.length])

  React.useEffect(() => {
    if (!live || sampleEvents.length === 0) return
    const timer = window.setInterval(() => {
      if (!controlled) {
        setInternal((prev) =>
          [...prev, sampleEvents[emitIndex % sampleEvents.length] as StreamEvent].slice(-maxItems),
        )
        setEmitIndex((index) => index + 1)
      }
    }, intervalMs)
    return () => window.clearInterval(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- emitIndex advances per tick
  }, [live, controlled, sampleEvents, intervalMs, maxItems, emitIndex])

  function emit() {
    if (!canEmit) return
    const next = sampleEvents[emitIndex % sampleEvents.length] as StreamEvent
    setInternal((prev) => [...prev, next].slice(-maxItems))
    setEmitIndex((index) => index + 1)
  }

  function clear() {
    if (controlled) onClear?.()
    else setInternal([])
  }

  return (
    <div
      data-slot="event-stream"
      className={cn(eventStreamVariants({ density }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <span
          aria-hidden
          data-live={paused ? undefined : true}
          className={cn(
            "size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            paused ? "bg-muted-foreground" : "s02-breathe bg-rx-emerald motion-reduce:animate-none",
          )}
        />
        <p className="text-sm font-normal text-foreground">{title}</p>
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {paused ? "PAUSED" : "LIVE"} ·{" "}
          <span key={events.length} className="s02-pop-in inline-block tabular-nums motion-reduce:animate-none">
            {events.length}
          </span>
        </span>
        <div className="ml-auto flex items-center gap-1.5">
          {canEmit ? (
            <Button variant="ghost" size="sm" className="min-h-11" onClick={emit}>
              Emit event
            </Button>
          ) : null}
          {autoAppend || canEmit ? (
            <Button
              variant="ghost"
              size="sm"
              className="min-h-11"
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? <Play size={14} weight="light" /> : <Pause size={14} weight="light" />}
              {paused ? "Resume" : "Pause"}
            </Button>
          ) : null}
          <Button variant="ghost" size="sm" className="min-h-11" onClick={clear} disabled={events.length === 0}>
            Clear
          </Button>
        </div>
      </div>

      <ul
        ref={listRef}
        role="log"
        aria-live="polite"
        aria-label={title}
        className="max-h-64 overflow-y-auto overscroll-contain rounded-lg border border-border/35 bg-muted/40 px-3 py-2"
      >
        {events.map((event) => (
          <li
            key={event.id}
            className="s02-pop-in flex items-center gap-2.5 border-t border-border/35 py-1.5 motion-reduce:animate-none first:border-t-0 first:pt-0.5"
          >
            <KindGlyph kind={event.kind ?? "event"} />
            <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
              {event.title}
            </span>
            {event.source ? (
              <span className="hidden shrink-0 font-dotmatrix text-xs text-muted-foreground sm:block">
                {event.source}
              </span>
            ) : null}
            <span
              aria-hidden
              className={cn("size-1.5 shrink-0 rounded-full", KIND_DOT[event.kind ?? "event"])}
            />
            <time className="shrink-0 font-dotmatrix text-xs text-muted-foreground">{event.time}</time>
          </li>
        ))}
        {events.length === 0 ? (
          <li className="py-4 text-center text-sm font-normal text-muted-foreground">
            No events yet. New events append here.
          </li>
        ) : null}
      </ul>
    </div>
  )
}

export { EventStream, eventStreamVariants }
