import * as React from "react"

import { WatchlistPanel } from "@kumi/ui/watchlist-panel"

const LOOP_MS = 2600
const QUERIES = ["", "p95", "cache", ""]

/* Living demo loop: steps the filter text every 2.6s so the row list and
   the watched count narrow and restore. Hover/focus pauses it, typing in
   the filter hands over for good, and reduced motion never starts it
   (the full watchlist stays). */
function useLivingLoop(tick: () => void, intervalMs = LOOP_MS) {
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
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
    if (engaged || paused || reduced) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, reduced, intervalMs])

  return {
    handOver: () => setEngaged(true),
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export function WatchlistPanelExample() {
  const [step, setStep] = React.useState(0)
  const [typedQuery, setTypedQuery] = React.useState<string | null>(null)
  const { handOver, pauseProps } = useLivingLoop(() => {
    setStep((value) => (value + 1) % QUERIES.length)
  })

  return (
    <div className="grid w-full max-w-xl gap-4" {...pauseProps}>
      <WatchlistPanel
        query={typedQuery ?? QUERIES[step]}
        onQueryChange={(next) => {
          handOver()
          setTypedQuery(next)
        }}
      />
      <WatchlistPanel
        title="Database watchlist"
        items={[
          { id: "conns", label: "open connections", value: "412", thresholdLabel: "ALERT ABOVE 600", status: "ok" },
          { id: "locks", label: "lock waits", value: "17", thresholdLabel: "ALERT ABOVE 5 / MIN", status: "breached", deltaLabel: "+9 / 1H" },
        ]}
      />
    </div>
  )
}

export default WatchlistPanelExample
