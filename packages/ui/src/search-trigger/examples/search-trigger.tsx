import * as React from "react"

import { SearchTrigger } from "@kumi/ui/search-trigger"

/* Living preview: calm 2.6s autoplay of the primary state change. Pauses on
   hover/focus, hands over permanently on first interaction, static under
   prefers-reduced-motion, timers cleaned up on unmount. */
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
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onClick: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function SearchTriggerDemo() {
  const [open, setOpen] = React.useState(false)
  const loop = useLivingLoop(() => setOpen((value) => !value))

  return (
    <div {...loop} className="flex w-full flex-col gap-3">
      <SearchTrigger
        placeholder="Search docs"
        meta="248"
        onOpen={() => setOpen((value) => !value)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SEARCH / {open ? "OPEN" : "CLOSED"}
      </p>
    </div>
  )
}
