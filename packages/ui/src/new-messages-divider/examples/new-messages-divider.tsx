import * as React from "react"

import { NewMessagesDivider } from "@kumi/ui/new-messages-divider"

/* Living preview: the unread count ticks up on a calm 2.6s beat, pauses on
   hover/focus, hands over permanently on first interaction, static under
   prefers-reduced-motion. */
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

export function NewMessagesDividerExample() {
  const [count, setCount] = React.useState(2)
  const loop = useLivingLoop(() => setCount((value) => (value >= 4 ? 0 : value + 1)))

  return (
    <div {...loop} className="flex w-full max-w-xl flex-col gap-3">
      <p className="text-sm font-normal text-muted-foreground">Priya: Backfill finished in EU.</p>
      <NewMessagesDivider count={count} />
      <p className="text-sm font-normal text-foreground">Marcus: US runs tonight, same window.</p>
      <p className="text-sm font-normal text-muted-foreground">Agent: Staging resets at 03:00 UTC.</p>
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {count === 0 ? "All caught up" : `${count} unread below the divider`}
      </p>
    </div>
  )
}

export default NewMessagesDividerExample
