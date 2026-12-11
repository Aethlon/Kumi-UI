import * as React from "react"

import { cn } from "@kumi/utils"
import { RailToggle } from "@kumi/ui/rail-toggle"

const ITEMS = ["Home", "Runs", "Settings"]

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

export default function RailToggleExample() {
  const [expanded, setExpanded] = React.useState(false)
  const loop = useLivingLoop(() => setExpanded((value) => !value))

  return (
    <div {...loop} className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <RailToggle expanded={expanded} onExpandedChange={setExpanded} controlsId="demo-rail" />
        <RailToggle showLabel expanded={expanded} onExpandedChange={setExpanded} />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          RAIL · {expanded ? "EXPANDED" : "COLLAPSED"}
        </span>
      </div>
      <div
        id="demo-rail"
        data-state={expanded ? "expanded" : "collapsed"}
        className={cn(
          "grid gap-1 overflow-hidden rounded-lg border border-border/35 bg-card p-2 transition-[grid-template-columns,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          expanded ? "grid-cols-[11rem]" : "grid-cols-[4rem]",
        )}
      >
        {ITEMS.map((item) => (
          <span
            key={item}
            className="truncate rounded-md px-2 py-1.5 text-sm font-normal text-foreground"
          >
            {expanded ? item : item.slice(0, 1)}
          </span>
        ))}
      </div>
    </div>
  )
}
