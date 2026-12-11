import * as React from "react"

import { YearPicker } from "@kumi/ui/year-picker"

/* Deterministic 2.6s loop (4 × 650ms) cycling the committed year through
   the primary states the field reports. */
const YEARS = [2027, 2029, 2024, 2031] as const
const STEP_MS = 650

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function YearPickerDemo() {
  const [index, setIndex] = React.useState(0)
  /* Once the user commits a year the demo hands over permanently to it. */
  const [picked, setPicked] = React.useState<number | null | undefined>(undefined)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const year = picked !== undefined ? picked : (YEARS[index] ?? YEARS[0])

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % YEARS.length)
    }, STEP_MS)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="grid w-full max-w-sm gap-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
      <YearPicker
        label="Fiscal year"
        hint="Step decades with the arrows."
        value={year}
        onValueChange={(next) => {
          setStopped(true)
          setPicked(next)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        <span key={year ?? "unset"} className="s02-pop-in inline-block motion-reduce:animate-none">
          YEAR {year ?? "—"} · {year === null ? "UNSET" : year >= 2026 ? "CURRENT ERA" : "PAST"}
        </span>
      </p>
      <p className="text-xs font-normal text-muted-foreground">
        The committed year cycles on its own; opening the panel and choosing hands the demo over to you.
      </p>
    </div>
  )
}
