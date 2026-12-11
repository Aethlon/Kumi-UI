import * as React from "react"

import { ScrollArea } from "@kumi/ui/scroll-area"

const RELAYS = Array.from({ length: 12 }, (_, index) => ({
  id: `RELAY-${String(index + 1).padStart(3, "0")}`,
  uptime: `${98 - index}%`,
}))

const POSITIONS = ["TOP", "MIDDLE", "BOTTOM"] as const

/* Living preview: calm 2.6s autoplay scrolls the viewport through its
   extent. Pauses on hover/focus, hands over permanently on first
   interaction (including wheel/touch scroll), static under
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
    onWheel: () => setHandedOver(true),
  }
}

export default function ScrollAreaDemo() {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const [position, setPosition] = React.useState<(typeof POSITIONS)[number]>("TOP")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % POSITIONS.length
    const next = POSITIONS[stageRef.current]
    setPosition(next)
    const viewport = rootRef.current?.querySelector<HTMLElement>(
      '[data-slot="scroll-area-viewport"]',
    )
    if (!viewport) return
    const maxTop = Math.max(0, viewport.scrollHeight - viewport.clientHeight)
    const top =
      next === "TOP" ? 0 : next === "BOTTOM" ? maxTop : Math.round(maxTop / 2)
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (typeof viewport.scrollTo === "function") {
      viewport.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" })
    } else {
      viewport.scrollTop = top
    }
  })

  return (
    <div {...loop} ref={rootRef} className="flex w-full max-w-sm flex-col gap-2">
      <ScrollArea className="h-48 w-full rounded-xl bg-muted/30">
        <div className="grid gap-2 p-4">
          {RELAYS.map((relay) => (
            <div
              key={relay.id}
              className="flex items-center justify-between font-dotmatrix text-xs text-muted-foreground"
            >
              <span>{relay.id}</span>
              <span>{relay.uptime}</span>
            </div>
          ))}
        </div>
      </ScrollArea>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        POSITION / {position}
      </p>
    </div>
  )
}
