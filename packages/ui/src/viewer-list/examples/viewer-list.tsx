import * as React from "react"

import { ViewerList, type Viewer } from "@kumi/ui/viewer-list"

const VIEWERS: Viewer[] = [
  { name: "Miko Tanaka", tone: "sky", viewedAt: "NOW" },
  { name: "Keropunk", tone: "emerald", viewedAt: "2M AGO" },
  { name: "Yuki Oni", tone: "rose", viewedAt: "9M AGO" },
  { name: "Ada Lovelace", tone: "amber", viewedAt: "1H AGO" },
]

/* Living example: how many viewers are shown cycles 2 → 4 → 1 → 4 on a calm
   2.6s loop; hover/focus pauses it, any interaction hands over permanently,
   timers clean up on unmount, and reduced motion pins 2 shown. */
const MAXES = [2, 4, 1, 4]

export default function ViewerListExample() {
  const [max, setMax] = React.useState(2)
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
    const timer = window.setInterval(() => setTick((value) => (value + 1) % MAXES.length), 2600)
    return () => window.clearInterval(timer)
  }, [loopActive])

  React.useEffect(() => {
    if (loopActive) setMax(MAXES[tick % MAXES.length] as number)
  }, [loopActive, tick])

  const shown = Math.min(max, VIEWERS.length)

  return (
    <div
      data-example="viewer-list"
      data-loop-active={loopActive || undefined}
      data-handover={handedOver || undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setHandedOver(true)}
      onKeyDownCapture={() => setHandedOver(true)}
      className="flex w-full max-w-sm flex-col gap-4"
    >
      <ViewerList viewers={VIEWERS} total={12} max={max} />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        12 views total · {shown} shown
      </p>
    </div>
  )
}
