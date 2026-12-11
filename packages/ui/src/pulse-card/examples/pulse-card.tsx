import * as React from "react"

import { PulseCard } from "@kumi/ui/pulse-card"
import type { PulseCardStatus } from "@kumi/ui/pulse-card"

const STATUSES: PulseCardStatus[] = ["live", "ok", "warn", "down"]

const READINGS: Record<PulseCardStatus, { value: number; caption: string }> = {
  live: { value: 1284, caption: "Heartbeats every 5 s" },
  ok: { value: 1210, caption: "Heartbeats every 5 s" },
  warn: { value: 940, caption: "Latency rising - last 12 min" },
  down: { value: 0, caption: "Last seen 6 minutes ago" },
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

export default function PulseCardDemo() {
  const [statusIndex, setStatusIndex] = React.useState(0)
  const [pulsing, setPulsing] = React.useState(true)
  const loop = useLivingLoop(() => {
    setStatusIndex((current) => (current + 1) % STATUSES.length)
  })
  const status = STATUSES[statusIndex % STATUSES.length]
  const reading = READINGS[status]

  return (
    <div {...loop.loopProps} className="grid w-full max-w-sm gap-3">
      <PulseCard
        label="Edge gateway"
        value={reading.value}
        unit="req/s"
        status={status}
        caption={reading.caption}
        pulsing={pulsing}
        onPulsingChange={(next) => {
          loop.handOver()
          setPulsing(next)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {`STATUS ${status.toUpperCase()} - PULSE ${pulsing ? "ON" : "OFF"}`}
      </p>
    </div>
  )
}
