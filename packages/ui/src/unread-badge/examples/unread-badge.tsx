import * as React from "react"

import { UnreadBadge } from "@kumi/ui/unread-badge"

/* Living example: the unread count changes on a calm 2.6s loop (including
   clearing to zero); hover/focus pauses it, any interaction hands over
   permanently, timers clean up on unmount, and reduced motion pins 3. */
const COUNTS = [3, 12, 0, 5]

export default function UnreadBadgeExample() {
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

  const count = COUNTS[tick % COUNTS.length] as number

  return (
    <div
      data-example="unread-badge"
      data-loop-active={loopActive || undefined}
      data-handover={handedOver || undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setHandedOver(true)}
      onKeyDownCapture={() => setHandedOver(true)}
      className="flex flex-col items-start gap-3"
    >
      <div className="flex items-center gap-2">
        <span className="text-sm font-normal text-foreground">Inbox</span>
        <UnreadBadge count={count} />
        <UnreadBadge dot tone="destructive" />
        <UnreadBadge count={120} tone="muted" />
      </div>
      <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">
        count: {String(count).padStart(2, "0")}
      </span>
    </div>
  )
}
