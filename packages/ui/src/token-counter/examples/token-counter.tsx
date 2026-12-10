import * as React from "react"

import { TokenCounter } from "@kumi/ui/token-counter"

const FRAMES = [
  { input: 68400, output: 3120 },
  { input: 71250, output: 4380 },
  { input: 75980, output: 5960 },
]

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const listener = () => setReduced(query.matches)
    query.addEventListener?.("change", listener)
    return () => query.removeEventListener?.("change", listener)
  }, [])
  return reduced
}

/* Living example: the accounting ticks to a new frame every 2.6s so the
   figures re-settle, pauses on hover/focus and hands over for good on the
   first pointer/key press. Reduced motion pins the first frame. */
export default function TokenCounterDemo() {
  const [frame, setFrame] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const current = FRAMES[frame % FRAMES.length]

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => setFrame((value) => value + 1), 2600)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver])

  return (
    <div
      data-living={reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
    >
      <TokenCounter input={current.input} output={current.output} />
    </div>
  )
}
