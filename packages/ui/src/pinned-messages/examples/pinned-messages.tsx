import * as React from "react"

import { PinnedMessages, type PinnedMessageItem } from "@kumi/ui/pinned-messages"

/* Living preview: rows unpin one by one on a calm 2.6s beat, then the full
   set streams back in, pause on hover/focus, hand over permanently on first
   interaction, static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

const INITIAL: PinnedMessageItem[] = [
  { id: "m1", author: "Priya", text: "Cutover is Friday 16:00 UTC — freeze merges from Thursday.", meta: "08:42" },
  { id: "m2", author: "Marcus", text: "Backfill finished in EU; US runs tonight.", meta: "#A013F" },
  { id: "m3", author: "Agent", text: "Staging resets at 03:00 UTC.", meta: "03:00" },
]

export function PinnedMessagesExample() {
  const [messages, setMessages] = React.useState(INITIAL)
  const [jumped, setJumped] = React.useState<string>("Nothing jumped to yet")
  const loop = useLivingLoop(() =>
    setMessages((current) => {
      if (current.length === 0) return INITIAL
      return current.slice(0, -1)
    }),
  )

  return (
    <div {...loop} className="flex w-full max-w-xl flex-col gap-3">
      <PinnedMessages
        messages={messages}
        onJump={(message) => setJumped(`Jumped to: ${message.text}`)}
        onUnpin={(message) => setMessages((current) => current.filter((entry) => entry.id !== message.id))}
      />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {jumped}
      </p>
    </div>
  )
}

export default PinnedMessagesExample
