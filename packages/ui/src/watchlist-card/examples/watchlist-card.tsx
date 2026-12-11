import * as React from "react"

import { WatchlistCard } from "@kumi/ui/watchlist-card"

const LOOP_MS = 2600
/* p95 latency walks OK -> warning band -> breached -> back down. */
const VALUES = [760, 792, 818, 842, 800, 744]

/* Living demo loop: steps the watched value every 2.6s so the number, delta
   and status badge all move together. Hover/focus pauses it, toggling the
   watch eye hands over for good, and reduced motion never starts it (the
   warning-band reading stays). */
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
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDownCapture: () => setEngaged(true),
    },
  }
}

export function WatchlistCardExample() {
  const [step, setStep] = React.useState(0)
  const { pauseProps } = useLivingLoop(() => {
    setStep((value) => (value + 1) % VALUES.length)
  })
  const value = VALUES[step]

  return (
    <div className="grid w-full max-w-md gap-4" {...pauseProps}>
      <WatchlistCard
        label="p95 latency"
        value={value}
        unit="ms"
        deltaLabel="+8.1% / 1H"
        threshold={800}
        sparkline={[690, 705, 720, 745, 730, value]}
      />
      <WatchlistCard label="error rate" value={0.4} unit="%" decimals={2} threshold={2} operator="above" deltaLabel="+0.1 / 1H" />
    </div>
  )
}

export default WatchlistCardExample
