import * as React from "react"

import { UptimeStrip } from "@kumi/ui/uptime-strip"
import type { UptimeStripDay } from "@kumi/ui/uptime-strip"

const END = "2026-12-10T00:00:00"
const COUNT = 90
/* How many days ago the outage in this stage sits; the loop walks it closer. */
const STAGES = [9, 5, 2]

function buildDays(outageAgo: number): UptimeStripDay[] {
  const end = new Date(END).getTime()
  return Array.from({ length: COUNT }, (_, index) => {
    const date = new Date(end - (COUNT - 1 - index) * 86_400_000)
    if (index === COUNT - 1 - outageAgo) return { date, status: "down" as const, uptime: 91.2, label: "INC-241" }
    if (index === COUNT - outageAgo) return { date, status: "degraded" as const, uptime: 98.4 }
    if (index === 12) return { date, status: "maintenance" as const, uptime: 100 }
    return { date, status: "up" as const, uptime: 99.9 + ((index * 13) % 10) / 100 }
  })
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Living preview: a calm autoplay slides the recent outage across the strip.
   It pauses on hover/focus, hands over permanently on the first day
   interaction (click or keyboard), and stays static under
   prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step

  React.useEffect(() => {
    if (paused || handedOver || prefersReducedMotion()) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, intervalMs])

  const loopProps = {
    "data-autoplay": handedOver ? "handed-over" : paused ? "paused" : prefersReducedMotion() ? "static" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: (event: React.FocusEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDownCapture: () => setHandedOver(true),
  }
  return { loopProps, handOver: () => setHandedOver(true) }
}

export default function UptimeStripDemo() {
  const [index, setIndex] = React.useState(0)
  const [readout, setReadout] = React.useState("Hover a day")
  const { loopProps, handOver } = useLivingLoop(
    () => setIndex((current) => (current + 1) % STAGES.length),
  )

  return (
    <div {...loopProps} className="grid w-full max-w-xl gap-3">
      <UptimeStrip
        days={buildDays(STAGES[index])}
        endDate={END}
        service="api"
        onDayHover={(day) => setReadout(`${day.status} - ${day.uptime ? `${day.uptime.toFixed(2)}%` : "no data"}`)}
        onDaySelect={(day, dayIndex) => {
          handOver()
          setReadout(`Selected day ${dayIndex + 1}: ${day.status}`)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        {readout}
      </p>
    </div>
  )
}
