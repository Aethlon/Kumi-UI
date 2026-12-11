import * as React from "react"

import { ChatListItem } from "@kumi/ui/chat-list-item"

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
    loopProps: {
      "data-autoplay": engaged
        ? "handed-over"
        : reduced
          ? "static"
          : paused
            ? "paused"
            : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

/* Deterministic 3-step cycle: unread -> typing -> read, then repeat. */
const STEPS = [
  { read: false, typing: false },
  { read: false, typing: true },
  { read: true, typing: false },
] as const

export default function ChatListItemExample() {
  const [read, setRead] = React.useState(false)
  const [typing, setTyping] = React.useState(false)
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % STEPS.length
    const step = STEPS[indexRef.current]
    setRead(step.read)
    setTyping(step.typing)
  })

  return (
    <div
      {...loop.loopProps}
      className="flex w-full max-w-md flex-col gap-1 rounded-2xl border border-border/35 bg-card p-1.5"
    >
      <ChatListItem
        title="Mira Chen"
        time="09:12"
        presence="online"
        previewSender="Mira"
        preview="Final draft is ready."
        unreadCount={read ? 0 : 3}
        typingLabel={typing ? "Mira is typing" : undefined}
        onSelect={() => {
          loop.handOver()
          setRead(true)
        }}
      />
      <div className="flex items-center gap-2 px-2 pt-1">
        <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">
          {read ? "read" : "unread 03"}
        </span>
      </div>
    </div>
  )
}
