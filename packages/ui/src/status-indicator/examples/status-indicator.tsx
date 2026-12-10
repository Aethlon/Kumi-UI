import { useEffect, useRef, useState } from "react"

import { Button } from "@kumi/ui/button"
import { StatusIndicator, type Status } from "@kumi/ui/status-indicator"

const STATUSES: Status[] = [
  "online",
  "running",
  "busy",
  "paused",
  "complete",
  "idle",
  "error",
  "offline",
]
const VISIBLE = 5

/* Living preview: calm autoplay of the primary state. Pauses on hover/focus,
   hands over permanently on the first interaction, static under reduced
   motion. */
function useCalmLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)
  const [reduced, setReduced] = useState(() =>
    typeof window === "undefined"
      ? true
      : !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  )
  const stepRef = useRef(step)
  stepRef.current = step

  useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  useEffect(() => {
    if (paused || held || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, held, reduced, intervalMs])

  return {
    "data-autoplay": held ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: () => setPaused(false),
    onPointerDownCapture: () => setHeld(true),
    onKeyDownCapture: () => setHeld(true),
  } as const
}

export default function StatusIndicatorDemo() {
  const [offset, setOffset] = useState(0)
  const loop = useCalmLoop(() => setOffset((value) => (value + 1) % STATUSES.length))
  const shown = Array.from(
    { length: VISIBLE },
    (_, index) => STATUSES[(offset + index) % STATUSES.length],
  )

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {shown.map((status, index) => (
          <StatusIndicator key={index} status={status} />
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setOffset((value) => (value + 1) % STATUSES.length)}
        >
          Cycle statuses
        </Button>
        <span
          aria-live="polite"
          className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
        >
          {shown.join(" / ")}
        </span>
      </div>
    </div>
  )
}
