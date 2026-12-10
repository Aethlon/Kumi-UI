import * as React from "react"

import { WatchdogPanel } from "@kumi/ui/watchdog-panel"
import type { WatchdogCheck } from "@kumi/ui/watchdog-panel"

const INITIAL: WatchdogCheck[] = [
  { id: "api", label: "API health", status: "healthy", lastRun: "08:42", interval: "every 30s" },
  { id: "db", label: "Database", status: "degraded", lastRun: "08:41", interval: "every 1m", detail: "Replica lag 41s" },
  { id: "queue", label: "Job queue", status: "healthy", lastRun: "08:42", interval: "every 30s" },
]

/* Living example: re-runs one check per tick (rotating), pauses on hover/focus,
   hands over on interaction, and parks under prefers-reduced-motion. */
function useLivingLoop(advance: () => void, intervalMs = 2600) {
  const [hovered, setHovered] = React.useState(false)
  const [focused, setFocused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const advanceRef = React.useRef(advance)

  React.useEffect(() => {
    advanceRef.current = advance
  })

  React.useEffect(() => {
    if (handedOver || hovered || focused || typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => advanceRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [handedOver, hovered, focused, intervalMs])

  return {
    handOver: () => setHandedOver(true),
    bind: {
      onPointerEnter: () => setHovered(true),
      onPointerLeave: () => setHovered(false),
      onFocusCapture: () => setFocused(true),
      onBlurCapture: () => setFocused(false),
      onClickCapture: () => setHandedOver(true),
    },
  }
}

export function WatchdogPanelExample() {
  const [checks, setChecks] = React.useState<WatchdogCheck[]>(INITIAL)
  const cursor = React.useRef(0)
  const loop = useLivingLoop(() => {
    cursor.current = (cursor.current + 1) % INITIAL.length
    const target = cursor.current
    setChecks((current) =>
      current.map((check, index) =>
        index === target
          ? {
              ...check,
              status: check.status === "healthy" ? "degraded" : "healthy",
              lastRun: "just now",
              detail: check.status === "healthy" ? "heartbeat missed" : undefined,
            }
          : check,
      ),
    )
  })

  function checkNow(id: string) {
    setChecks((current) =>
      current.map((check) =>
        check.id === id
          ? { ...check, status: "healthy", lastRun: "just now", detail: undefined }
          : check,
      ),
    )
  }

  return (
    <div className="grid w-full max-w-md gap-3" {...loop.bind}>
      <WatchdogPanel checks={checks} onCheckNow={checkNow} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {checks.every((check) => check.status === "healthy")
          ? "ALL CHECKS HEALTHY AFTER RE-RUN"
          : "RE-RUN A CHECK TO UPDATE ITS LAST-RUN TIME"}
      </p>
    </div>
  )
}

export default WatchdogPanelExample
