import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ReadingIndicator } from "@kumi/ui/reading-indicator"
import type { ReadingIndicatorStatus } from "@kumi/ui/reading-indicator"

const STATUSES: { id: ReadingIndicatorStatus; label: string }[] = [
  { id: "sent", label: "Sent" },
  { id: "delivered", label: "Delivered" },
  { id: "seen", label: "Seen" },
  { id: "typing", label: "Typing" },
]

/* Living preview: advance the delivery state on a calm beat. It pauses on hover
   or focus, hands over permanently on the first interaction, and stays static
   under prefers-reduced-motion (the buttons still drive it by hand). */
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

export function ReadingIndicatorExample() {
  const [status, setStatus] = React.useState<ReadingIndicatorStatus>("seen")
  const loop = useLivingLoop(() => {
    setStatus((current) => {
      const index = STATUSES.findIndex((entry) => entry.id === current)
      return STATUSES[(index + 1) % STATUSES.length]?.id ?? "seen"
    })
  })

  return (
    <div {...loop} className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <div className="flex flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-surface)]">
        <p className="text-sm font-normal text-foreground">
          The patch is ready on the feature branch.
        </p>
        <ReadingIndicator status={status} timestamp={status === "typing" ? undefined : "08:42"} />
      </div>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Reading state">
        {STATUSES.map((entry) => (
          <Button
            key={entry.id}
            size="sm"
            variant={status === entry.id ? "secondary" : "ghost"}
            aria-pressed={status === entry.id}
            onClick={() => setStatus(entry.id)}
          >
            {entry.label}
          </Button>
        ))}
      </div>
    </div>
  )
}

export default ReadingIndicatorExample
