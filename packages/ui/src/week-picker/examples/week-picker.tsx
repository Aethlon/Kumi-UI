import * as React from "react"

import { WeekPicker, type WeekValue } from "@kumi/ui/week-picker"
import { Badge } from "@kumi/ui/badge"

/* Deterministic 2.6s loop (4 × 650ms) moving the selection through the
   year's primary states, including stepping across the year boundary. */
const WEEKS: WeekValue[] = [
  { year: 2026, week: 12 },
  { year: 2026, week: 20 },
  { year: 2026, week: 52 },
  { year: 2027, week: 1 },
]
const STEP_MS = 650

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function WeekPickerDemo() {
  const [index, setIndex] = React.useState(0)
  /* Once the user picks, the demo hands over permanently to their week. */
  const [picked, setPicked] = React.useState<WeekValue | null>(null)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const week = picked ?? WEEKS[index] ?? WEEKS[0]

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % WEEKS.length)
    }, STEP_MS)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="grid w-full max-w-md gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
      <WeekPicker
        label="Reporting week"
        value={week}
        onValueChange={(next) => {
          setStopped(true)
          setPicked(next)
        }}
      />
      <p aria-live="polite" className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Selected{" "}
        <Badge variant="secondary" className="font-dotmatrix">
          <span key={`${week.year}-W${week.week}`} className="s02-pop-in inline-block motion-reduce:animate-none">
            {week.year} · W{String(week.week).padStart(2, "0")}
          </span>
        </Badge>
      </p>
      <p className="text-xs font-normal text-muted-foreground">
        The selection steps through the year on its own; picking a week hands the demo over to you.
      </p>
    </div>
  )
}
