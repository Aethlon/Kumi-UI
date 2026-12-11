import * as React from "react"

import { SystemMessage } from "@kumi/ui/system-message"

const MESSAGES = [
  "Channel created · 4 members joined",
  "Maya joined the thread",
  "Priya marked the release ready",
  "Thread archived · 12 messages",
] as const

/* Living preview: the notice advances on a calm 2.6s loop. It pauses on
   hover or focus, hands over permanently on the first interaction, and
   stays static under prefers-reduced-motion. */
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
    onClick: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function SystemMessageExample() {
  const [index, setIndex] = React.useState(0)
  const loop = useLivingLoop(() => {
    setIndex((current) => (current + 1) % MESSAGES.length)
  })

  return (
    <div {...loop} className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <SystemMessage key={MESSAGES[index]}>{MESSAGES[index]}</SystemMessage>
      <p
        role="status"
        className="text-center font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums"
      >
        notice {String(index + 1).padStart(2, "0")} / {String(MESSAGES.length).padStart(2, "0")}
      </p>
    </div>
  )
}
