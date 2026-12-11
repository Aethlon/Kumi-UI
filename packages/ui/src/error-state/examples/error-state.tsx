import * as React from "react"

import { ErrorState } from "@kumi/ui/error-state"

const SCENARIOS = [
  {
    title: "Telemetry unavailable",
    description: "RELAY-0420 stopped reporting 4 minutes ago. Last frame was received at 08:37:12.",
  },
  {
    title: "Sync failed",
    description: "The last sync stopped halfway. 12 rows are still on this device.",
  },
  {
    title: "Connection lost",
    description: "The relay link dropped. Changes still save locally and retry later.",
  },
] as const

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

export default function ErrorStateDemo() {
  const [cycle, setCycle] = React.useState(0)
  const [retries, setRetries] = React.useState(0)
  const loop = useLivingLoop(() => setCycle((current) => (current + 1) % SCENARIOS.length))
  const scenario = SCENARIOS[cycle] ?? SCENARIOS[0]

  return (
    <div {...loop.loopProps} className="grid w-full min-w-0 gap-3">
      <ErrorState
        title={scenario?.title}
        description={scenario?.description}
        onRetry={() => {
          loop.handOver()
          setRetries((current) => current + 1)
        }}
      />
      {retries > 0 ? (
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          RETRY REQUESTED {retries}×
        </p>
      ) : null}
    </div>
  )
}
