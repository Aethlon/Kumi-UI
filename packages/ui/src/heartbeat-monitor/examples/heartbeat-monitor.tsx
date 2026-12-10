import * as React from "react"

import { HeartbeatMonitor } from "@kumi/ui/heartbeat-monitor"
import type { HeartbeatStatus } from "@kumi/ui/heartbeat-monitor"

function formatTime(date: Date) {
  const pad = (value: number) => String(value).padStart(2, "0")
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

export function HeartbeatMonitorExample() {
  const [lastBeat, setLastBeat] = React.useState(() => formatTime(new Date()))
  const [status, setStatus] = React.useState<HeartbeatStatus>("live")

  React.useEffect(() => {
    if (status !== "live") return
    const timer = setInterval(() => setLastBeat(formatTime(new Date())), 2000)
    return () => clearInterval(timer)
  }, [status])

  return (
    <div className="grid w-full max-w-md gap-3">
      <HeartbeatMonitor
        title="worker-3"
        status={status}
        lastBeat={lastBeat}
        intervalLabel="EVERY 2S"
        beats={4}
      />
      <div className="flex flex-wrap items-center gap-2">
        {(["live", "stale", "down"] as const).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={status === value}
            onClick={() => setStatus(value)}
            className="inline-flex h-8 items-center rounded-lg border border-border/35 bg-background px-2.5 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none aria-pressed:bg-accent"
          >
            {value}
          </button>
        ))}
      </div>
    </div>
  )
}
