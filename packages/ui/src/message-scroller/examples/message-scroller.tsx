import * as React from "react"
import { ArrowClockwise } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@kumi/ui/message-scroller"

const SEED = [
  "telemetry frame received from RELAY-001",
  "heartbeat confirmed · latency 24ms",
  "queue drained, 0 retries pending",
  "archive mirror acknowledged",
]

export default function MessageScrollerDemo() {
  const [run, setRun] = React.useState(0)
  const [events, setEvents] = React.useState(() =>
    SEED.map((text, index) => ({ id: index + 1, text }))
  )

  React.useEffect(() => {
    if (events.length >= 12) return
    const timer = window.setTimeout(() => {
      setEvents((current) => [
        ...current,
        {
          id: current.length + 1,
          text: `event ${String(current.length + 1).padStart(2, "0")} · frame ingested`,
        },
      ])
    }, 1500)
    return () => window.clearTimeout(timer)
  }, [events.length])

  function replay() {
    setEvents(SEED.map((text, index) => ({ id: index + 1, text })))
    setRun((value) => value + 1)
  }

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-2">
      <div className="flex items-center justify-between gap-3 px-1">
        <span className="flex items-center gap-2 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
          <span aria-hidden className="s02-breathe size-1.5 rounded-full bg-brand" />
          live · {events.length} events
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={replay}
          className="gap-1.5 text-muted-foreground"
        >
          <ArrowClockwise size={14} weight="light" />
          Replay
        </Button>
      </div>
      <MessageScrollerProvider
        key={run}
        defaultScrollPosition="start"
        autoScroll={false}
      >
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
        New events append every 1.5s. Scroll up — the jump control fades in and
        returns you to the newest event.
      </p>
    </div>
  )
}
