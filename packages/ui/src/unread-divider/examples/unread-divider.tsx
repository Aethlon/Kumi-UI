import * as React from "react"

import { UnreadDivider } from "@kumi/ui/unread-divider"

/* Living example: the unread count cycles 3 → 1 → 0 → 4 on a calm 2.6s loop;
   hover/focus pauses it, any interaction (including Mark read) hands over
   permanently, timers clean up on unmount, reduced motion pins 3. */
const COUNTS = [3, 1, 0, 4]

export default function UnreadDividerExample() {
  const [count, setCount] = React.useState(3)
  const [tick, setTick] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  const loopActive = !paused && !handedOver && !reduced

  React.useEffect(() => {
    if (!loopActive) return
    const timer = window.setInterval(() => setTick((value) => (value + 1) % COUNTS.length), 2600)
    return () => window.clearInterval(timer)
  }, [loopActive])

  React.useEffect(() => {
    if (loopActive) setCount(COUNTS[tick % COUNTS.length] as number)
  }, [loopActive, tick])

  return (
    <div
      data-example="unread-divider"
      data-loop-active={loopActive || undefined}
      data-handover={handedOver || undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setHandedOver(true)}
      onKeyDownCapture={() => setHandedOver(true)}
      className="flex w-full max-w-md flex-col gap-4"
    >
      <UnreadDivider
        count={count}
        onMarkRead={() => {
          setHandedOver(true)
          setCount(0)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {count === 0 ? "All caught up" : `${count} unread below`}
      </p>
    </div>
  )
}
