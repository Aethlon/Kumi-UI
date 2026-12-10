import { useState } from "react"

import { PulseCard } from "@kumi/ui/pulse-card"
import type { PulseCardStatus } from "@kumi/ui/pulse-card"

const STATUSES: PulseCardStatus[] = ["live", "ok", "warn", "down"]

export default function PulseCardDemo() {
  const [statusIndex, setStatusIndex] = useState(0)
  const [pulsing, setPulsing] = useState(true)
  const status = STATUSES[statusIndex]

  return (
    <div className="grid w-full max-w-sm gap-3">
      <PulseCard
        label="Edge gateway"
        value={status === "down" ? 0 : 1284}
        unit="req/s"
        status={status}
        caption={status === "down" ? "Last seen 6 minutes ago" : "Heartbeats every 5 s"}
        pulsing={pulsing}
        onPulsingChange={setPulsing}
      />
      <button
        type="button"
        onClick={() => setStatusIndex((current) => (current + 1) % STATUSES.length)}
        className="w-fit rounded-md border border-border/35 bg-card px-2.5 py-1.5 text-sm text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        Next status
      </button>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {`STATUS ${status?.toUpperCase()} · PULSE ${pulsing ? "ON" : "OFF"}`}
      </p>
    </div>
  )
}
