import * as React from "react"

import { DatePicker } from "@kumi/ui/date-picker"

const STAGES = [
  new Date(2026, 11, 9),
  new Date(2026, 11, 14),
  new Date(2027, 0, 5),
  new Date(2026, 10, 24),
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function DatePickerDemo() {
  const [date, setDate] = React.useState<Date | undefined>(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setDate(STAGES[stageRef.current])
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-sm rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
      <div className="flex flex-col items-start gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-micro">Start date</span>
          <DatePicker
            value={date}
            onValueChange={(next) => {
              loop.handOver()
              setDate(next)
            }}
          />
        </div>
        <p className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />
          SELECTED /{" "}
          {date
            ? date
                .toLocaleDateString("en-GB", {
                  weekday: "short",
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
                .toUpperCase()
            : "—"}
        </p>
        <p className="text-sm font-normal text-muted-foreground">
          Selecting a day commits the value and closes the popover
          immediately. Click the selected day again to clear it.
        </p>
      </div>
    </div>
  )
}
