import * as React from "react"

import { Calendar } from "@kumi/ui/calendar"

const STAGES: Array<Date | undefined> = [
  new Date(2026, 11, 11),
  new Date(2026, 11, 18),
  new Date(2026, 11, 25),
  undefined,
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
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
    onKeyDown: () => setHandedOver(true),
  }
}

export default function CalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setDate(STAGES[stageRef.current])
  })

  return (
    <div {...loop} className="w-full max-w-sm rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
      <div className="flex flex-col items-start gap-4">
        <Calendar mode="single" selected={date} onSelect={setDate} />
        <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
          SELECTED /{" "}
          {date
            ? date
                .toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
                .toUpperCase()
            : "NONE"}
        </p>
        <p className="text-sm font-normal text-muted-foreground">
          The inline primitive: 44px touch cells on small screens, a today
          dot, and a brand fill on the selected day. Popover pickers build
          on this grid.
        </p>
      </div>
    </div>
  )
}
