import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ContextViewer } from "@kumi/ui/context-viewer"

const LOOP_MS = 2400

/* Living demo loop: adds one conversation turn per 2.4s, then wraps.
   Hover/focus pauses it, the button hands over for good, and reduced motion
   never starts it. */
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

export function ContextViewerExample() {
  const [turns, setTurns] = React.useState(0)
  const { handOver, pauseProps } = useLivingLoop(() =>
    setTurns((value) => (value >= 4 ? 0 : value + 1)),
  )

  const segments = [
    { id: "system", label: "System", tokens: 4200, color: "var(--brand)" },
    { id: "conversation", label: "Conversation", tokens: 21_900 + turns * 12_800, color: "var(--rx-emerald)" },
    { id: "files", label: "Files", tokens: 38_400, color: "var(--rx-sky)" },
    { id: "tools", label: "Tool results", tokens: 14_200, color: "var(--rx-amber)" },
  ]

  return (
    <div className="grid w-full max-w-md gap-3" {...pauseProps}>
      <ContextViewer total={128_000} segments={segments} />
      <ContextViewer total={128_000} used={104_000} label="Without segments" showLegend={false} />
      <div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="min-h-11 sm:min-h-7"
          onClick={() => {
            handOver()
            setTurns((value) => Math.min(4, value + 1))
          }}
        >
          Add a turn
        </Button>
      </div>
    </div>
  )
}

export default ContextViewerExample
