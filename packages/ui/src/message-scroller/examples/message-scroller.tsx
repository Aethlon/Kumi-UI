import * as React from "react"

import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@kumi/ui/message-scroller"
import { cn } from "@kumi/utils"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    engaged,
    paused,
    reduced,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const SEED: string[] = [
  "telemetry frame received from RELAY-001",
  "heartbeat confirmed · latency 24ms",
  "queue drained, 0 retries pending",
  "archive mirror acknowledged",
]

const MAX_EVENTS = 8

export default function MessageScrollerDemo() {
  const [run, setRun] = React.useState(0)
  const [events, setEvents] = React.useState(() =>
    SEED.map((text, index) => ({ id: index + 1, text })),
  )
  const eventsRef = React.useRef(events)
  const loop = useLivingLoop(() => {
    const current = eventsRef.current
    if (current.length >= MAX_EVENTS) {
      const seed = SEED.map((text, index) => ({ id: index + 1, text }))
      eventsRef.current = seed
      setEvents(seed)
      setRun((value) => value + 1)
      return
    }
    const next = current.length + 1
    const appended = [
      ...current,
      { id: next, text: `event ${String(next).padStart(2, "0")} · frame ingested` },
    ]
    eventsRef.current = appended
    setEvents(appended)
  })

  const stateWord = loop.reduced ? "static" : loop.engaged ? "held" : loop.paused ? "paused" : "live"

  return (
    <div
      {...loop.loopProps}
      onWheelCapture={loop.handOver}
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-2"
    >
      <div className="flex items-center justify-between gap-3 px-1">
        <span
          aria-live="polite"
          className="flex items-center gap-2 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase"
        >
          <span
            aria-hidden
            className={cn(
              "size-1.5 shrink-0 rounded-full bg-brand transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              stateWord === "live" && "s02-breathe",
            )}
          />
          {stateWord} · {events.length} events
        </span>
      </div>
      <MessageScrollerProvider key={run} defaultScrollPosition="start" autoScroll={false}>
        <MessageScroller className="h-72 rounded-xl bg-muted/20 sm:h-64">
          <MessageScrollerViewport>
            <MessageScrollerContent className="gap-2">
              {events.map((event) => (
                <MessageScrollerItem key={event.id} messageId={String(event.id)}>
                  <div className="s02-reveal flex items-center gap-2.5 rounded-lg bg-card px-3 py-2.5 shadow-[var(--shadow-surface)]">
                    <span
                      aria-hidden
                      className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums"
                    >
                      {String(event.id).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 truncate text-sm font-normal text-muted-foreground">
                      {event.text}
                    </span>
                  </div>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        New events append calmly. Scroll up — the jump control fades in and
        returns you to the newest event.
      </p>
    </div>
  )
}
