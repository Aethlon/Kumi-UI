import * as React from "react"

import { PinConversation } from "@kumi/ui/pin-conversation"

/* Living preview: the pin toggles on a calm 2.6s beat so the badge reveal is
   seen on its own, pause on hover/focus, hand over permanently on first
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

export default function PinConversationExample() {
  const [pinned, setPinned] = React.useState(false)
  const loop = useLivingLoop(() => setPinned((value) => !value))

  return (
    <div {...loop} className="flex w-full max-w-md flex-col items-start gap-4">
      <PinConversation conversationName="Design crit" pinned={pinned} onPinnedChange={setPinned} />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {pinned ? "Pinned to top" : "Not pinned"}
      </p>
    </div>
  )
}
