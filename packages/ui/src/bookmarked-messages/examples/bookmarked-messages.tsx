import * as React from "react"

import { BookmarkedMessages, type BookmarkedMessageItem } from "@kumi/ui/bookmarked-messages"

const INITIAL: BookmarkedMessageItem[] = [
  { id: "m1", author: "Agent", text: "The staging database resets nightly at 03:00 UTC.", meta: "07:15" },
  { id: "m2", author: "Priya", text: "Read the RFC before Thursday's design review.", meta: "#C304D" },
]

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

export function BookmarkedMessagesExample() {
  const [messages, setMessages] = React.useState(INITIAL)
  const [jumped, setJumped] = React.useState<string>("Nothing jumped to yet")
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    const target = INITIAL[indexRef.current % INITIAL.length]
    indexRef.current += 1
    setJumped(`Jumped to: ${target.text}`)
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <BookmarkedMessages
        messages={messages}
        onJump={(message) => setJumped(`Jumped to: ${message.text}`)}
        onUnbookmark={(message) => setMessages((current) => current.filter((entry) => entry.id !== message.id))}
      />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {jumped}
      </p>
    </div>
  )
}

export default BookmarkedMessagesExample
