import * as React from "react"

import { TypingUsers } from "@kumi/ui/typing-users"

const NAMES = ["Miko Tanaka", "Keropunk", "Yuki Oni", "Ada Lovelace"]
const COUNTS = [2, 1, 0, 4]

/* Living example: who is typing changes on a calm 2.6s loop (including
   nobody); hover/focus pauses it, any interaction hands over permanently,
   timers clean up on unmount, and reduced motion pins the first state. */
export default function TypingUsersExample() {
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
      data-example="typing-users"
      data-loop-active={loopActive || undefined}
      data-handover={handedOver || undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setHandedOver(true)}
      onKeyDownCapture={() => setHandedOver(true)}
      className="flex w-full max-w-md flex-col items-start gap-4"
    >
      <div className="flex min-h-8 items-center">
        <TypingUsers users={NAMES.slice(0, count)} emptyLabel="No one is typing" />
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {count} typing
      </p>
    </div>
  )
}
