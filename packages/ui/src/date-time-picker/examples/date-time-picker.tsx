import * as React from "react"

import { DateTimePicker } from "@kumi/ui/date-time-picker"

const STAGES = [
  new Date(2026, 11, 9, 8, 41),
  new Date(2026, 11, 10, 9, 30),
  new Date(2026, 11, 11, 14, 5),
  new Date(2026, 11, 12, 17, 20),
]

function format(date?: Date) {
  if (!date) return "—"
  const day = date
    .toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    .toUpperCase()
  const time = `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`
  return `${day} · ${time}`
}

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

export default function DateTimePickerDemo() {
  const [value, setValue] = React.useState<Date | undefined>(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setValue(STAGES[stageRef.current])
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-sm rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
      <div className="flex flex-col items-start gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-micro">Scheduled run</span>
          <DateTimePicker
            value={value}
            onValueChange={(next) => {
              loop.handOver()
              setValue(next)
            }}
          />
        </div>
        <p className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />
          SELECTED / {format(value)}
        </p>
        <p className="text-sm font-normal text-muted-foreground">
          Day and time edit a draft together — the header shows the
          combined value and nothing commits until Done.
        </p>
      </div>
    </div>
  )
}
