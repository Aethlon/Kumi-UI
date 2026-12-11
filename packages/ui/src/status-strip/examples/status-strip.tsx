import * as React from "react"

import { StatusStrip } from "@kumi/ui/status-strip"
import { Button } from "@kumi/ui/button"
import type { StatusStripDay } from "@kumi/ui/status-strip"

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

const END = "2026-12-10T00:00:00"
const SERVICES = ["api", "cdn", "database"] as const

function buildDays(service: string): StatusStripDay[] {
  const end = new Date(END).getTime()
  const dip = service === "database" ? 69 : service === "cdn" ? 82 : 74
  return Array.from({ length: 90 }, (_, index) => {
    const date = new Date(end - (89 - index) * 86_400_000)
    if (index === dip) return { date, status: "outage" as const, incidents: 2, label: `${service.toUpperCase()}-INC` }
    if (index === dip + 1) return { date, status: "degraded" as const, incidents: 1 }
    return { date, status: "operational" as const, incidents: 0 }
  })
}

export default function StatusStripDemo() {
  const [service, setService] = React.useState<(typeof SERVICES)[number]>("api")
  const [readout, setReadout] = React.useState("Hover a day")
  const loop = useLivingLoop(() => {
    setService((current) => SERVICES[(SERVICES.indexOf(current) + 1) % SERVICES.length])
  })

  return (
    <div {...loop.loopProps} className="grid w-full max-w-xl gap-3">
      <StatusStrip
        title={`Status - ${service}`}
        days={buildDays(service)}
        endDate={END}
        onDayHover={(day) => setReadout(`${day.status}${day.incidents ? ` - ${day.incidents} incidents` : ""}`)}
      />
      <div className="flex flex-wrap items-center gap-2">
        {SERVICES.map((name) => (
          <Button
            key={name}
            type="button"
            size="sm"
            variant={service === name ? "default" : "outline"}
            className="min-h-11 sm:min-h-9"
            onClick={() => {
              loop.handOver()
              setService(name)
            }}
          >
            {name}
          </Button>
        ))}
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {readout}
        </p>
      </div>
    </div>
  )
}
