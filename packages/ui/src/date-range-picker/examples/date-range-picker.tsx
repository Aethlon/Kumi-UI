import * as React from "react"

import { DateRangePicker, type DateRange } from "@kumi/ui/date-range-picker"

function startOfDay(date: Date) {
  const next = new Date(date)
  next.setHours(0, 0, 0, 0)
  return next
}

function rangeEndingDaysAgo(daysAgo: number, lengthDays: number): DateRange {
  const to = startOfDay(new Date())
  to.setDate(to.getDate() - daysAgo)
  const from = new Date(to)
  from.setDate(from.getDate() - (lengthDays - 1))
  return { from, to }
}

const STAGES: DateRange[] = [
  rangeEndingDaysAgo(0, 7),
  rangeEndingDaysAgo(0, 30),
  rangeEndingDaysAgo(7, 7),
  rangeEndingDaysAgo(0, 1),
]

function format(date?: Date) {
  return date
    ? date
        .toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
        .toUpperCase()
    : "—"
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

export default function DateRangePickerDemo() {
  const [range, setRange] = React.useState<DateRange | undefined>(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setRange(STAGES[stageRef.current])
  })

  const nights =
    range?.from && range?.to
      ? Math.round(
          (startOfDay(range.to).getTime() - startOfDay(range.from).getTime()) /
            86_400_000,
        )
      : null

  return (
    <div {...loop.loopProps} className="w-full max-w-md rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
      <div className="flex flex-col items-start gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-micro">Reporting window</span>
          <DateRangePicker
            value={range}
            onValueChange={(next) => {
              loop.handOver()
              setRange(next)
            }}
          />
        </div>
        <p className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />
          {format(range?.from)} → {format(range?.to)}
          {nights !== null ? ` · ${nights} NIGHT${nights === 1 ? "" : "S"}` : ""}
        </p>
        <p className="text-sm font-normal text-muted-foreground">
          Presets on the left set the range and close at once. Picking the
          end date after the start does the same; two months show side by
          side on wider screens.
        </p>
      </div>
    </div>
  )
}
