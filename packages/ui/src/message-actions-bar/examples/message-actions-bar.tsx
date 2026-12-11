import * as React from "react"

import { MessageActionsBar } from "@kumi/ui/message-actions-bar"
import type { MessageFeedback } from "@kumi/ui/message-actions-bar"

const TEXT = "The migration finished with no conflicts."

const SEQUENCE = ["Reply", "Helpful", "Copy", "Helpful"] as const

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

export function MessageActionsBarExample() {
  const [status, setStatus] = React.useState("Hover or focus the message")
  const indexRef = React.useRef(0)
  const hostRef = React.useRef<HTMLDivElement>(null)
  const loop = useLivingLoop(() => {
    const label = SEQUENCE[indexRef.current % SEQUENCE.length]
    indexRef.current += 1
    hostRef.current
      ?.querySelector<HTMLElement>(`[aria-label="${label}"]`)
      ?.click()
  })

  return (
    <div
      ref={hostRef}
      {...loop.loopProps}
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3"
    >
      <div className="group/message flex flex-col gap-2">
        <div className="rounded-2xl border border-border/35 bg-card px-3.5 py-3 shadow-[var(--shadow-surface)]">
          <p className="text-sm font-normal text-foreground">{TEXT}</p>
        </div>
        <MessageActionsBar
          text={TEXT}
          onReply={() => setStatus("Replying to this message")}
          onCopy={() => setStatus("Copied to clipboard")}
          onRegenerate={() => setStatus("Regenerating the reply")}
          onFeedback={(feedback: MessageFeedback) => setStatus(`Feedback: ${feedback ?? "cleared"}`)}
          onLongPress={() => setStatus("Bar pinned open (hold)")}
        />
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground" role="status">
        {status}
      </p>
      <p className="text-xs font-normal text-muted-foreground">
        Hover or focus reveals the bar on desktop; holding it pins it open.
      </p>
    </div>
  )
}

export default MessageActionsBarExample
