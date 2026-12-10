import * as React from "react"

import { FlipCard } from "@kumi/ui/flip-card"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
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
    onKeyDown: () => setHandedOver(true),
  }
}

export default function FlipCardDemo() {
  const [flipped, setFlipped] = React.useState(false)
  const loop = useLivingLoop(() => setFlipped((value) => !value))

  return (
    <div {...loop} className="flex w-full min-w-0 flex-col items-center gap-3">
      <FlipCard
        flipped={flipped}
        onFlippedChange={setFlipped}
        front={
          <>
            <p className="text-lg font-semibold tracking-tight text-foreground">Relay-07</p>
            <p className="text-sm font-normal text-muted-foreground">
              Hover, tap or press Enter to inspect the healthy path.
            </p>
          </>
        }
        back={
          <>
            <p className="font-dotmatrix text-xs text-brand">99.98% UPTIME</p>
            <p className="text-sm font-normal text-muted-foreground">
              61 runs in the last hour, zero failed handoffs.
            </p>
          </>
        }
      />
      <p className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {flipped ? "Back / health" : "Front / identity"}
      </p>
    </div>
  )
}
