import * as React from "react"

import { HeartbeatMonitor } from "@kumi/ui/heartbeat-monitor"
import type { HeartbeatStatus } from "@kumi/ui/heartbeat-monitor"

/* Living example: autoplay the primary state change, pause on hover/focus,
   hand over permanently on interaction, and stay static under reduced motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step

  React.useEffect(() => {
    if (engaged || paused || typeof window === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, intervalMs])

  return {
    engaged,
    engage: () => setEngaged(true),
    pauseProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
    },
  }
}

const BASE_SECONDS = 8 * 3600 + 42 * 60 + 17
const STATUSES: HeartbeatStatus[] = ["live", "stale", "down"]

function formatTime(totalSeconds: number) {
  const seconds = totalSeconds % 86400
  const pad = (value: number) => String(value).padStart(2, "0")
  return `${pad(Math.floor(seconds / 3600))}:${pad(Math.floor((seconds % 3600) / 60))}:${pad(seconds % 60)}`
}

export function HeartbeatMonitorExample() {
  const [tick, setTick] = React.useState(0)
  const [manual, setManual] = React.useState<HeartbeatStatus | null>(null)
  const loop = useLivingLoop(() => setTick((value) => value + 1))
  const status = manual ?? STATUSES[tick % STATUSES.length]
  const lastBeat = formatTime(BASE_SECONDS + tick * 2)

  return (
    <div className="grid w-full max-w-md gap-3" {...loop.pauseProps}>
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
            onClick={() => {
              loop.engage()
              setManual(value)
            }}
            className="inline-flex min-h-11 items-center rounded-lg border border-border/35 bg-background px-2.5 text-sm font-normal text-foreground transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] aria-pressed:bg-accent motion-reduce:transition-none sm:min-h-8"
          >
            {value}
          </button>
        ))}
      </div>
    </div>
  )
}

export default HeartbeatMonitorExample
