import * as React from "react"

import { TelemetryStrip } from "@kumi/ui/telemetry-strip"
import type { TelemetryChannel } from "@kumi/ui/telemetry-strip"

const CHANNELS: TelemetryChannel[] = [
  { id: "cpu", label: "CPU", value: 42, unit: "%", min: 5, max: 95 },
  { id: "mem", label: "Memory", value: 61, unit: "%", min: 10, max: 95 },
  { id: "net", label: "Network", value: 18, unit: "Mb/s", min: 0, max: 200 },
  { id: "queue", label: "Queue", value: 7, unit: "jobs", min: 0, max: 120 },
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Living preview: the strip ticks on its own interval. Hover/focus holds the
   ticking (and it resumes on leave); the first pointer press hands control to
   the user permanently, after which only the strip's own Pause/Resume button
   governs it. Under reduced motion it starts held and stays user-driven. */
export default function TelemetryStripDemo() {
  const [reduceMotion] = React.useState(prefersReducedMotion)
  const [running, setRunning] = React.useState(!reduceMotion)
  const [hoverPaused, setHoverPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [tick, setTick] = React.useState(0)

  const effectiveRunning = handedOver ? running : running && !hoverPaused

  return (
    <div
      data-autoplay={handedOver ? "handed-over" : reduceMotion ? "static" : hoverPaused ? "paused" : "on"}
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocus={() => setHoverPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHoverPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      className="grid w-full max-w-lg gap-3"
    >
      <TelemetryStrip
        channels={CHANNELS}
        running={effectiveRunning}
        onRunningChange={(next) => {
          setHandedOver(true)
          setRunning(next)
        }}
        onTick={(_, nextTick) => setTick(nextTick)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {`${effectiveRunning ? "STREAMING" : "HELD"} · LAST TICK ${String(tick).padStart(4, "0")}`}
      </p>
    </div>
  )
}
