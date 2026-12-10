import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ContextInspector } from "@kumi/ui/context-inspector"

const SEGMENTS = [
  { id: "system", label: "System prompt", tokens: 4200, color: "var(--brand)", description: "Instructions and tool rules" },
  { id: "files", label: "Files", tokens: 38_400, color: "var(--rx-sky)", description: "Attached repo files" },
  { id: "conversation", label: "Conversation", tokens: 21_900, color: "var(--rx-emerald)", description: "Prior turns in this thread" },
  { id: "memory", label: "Memory", tokens: 9_600, color: "var(--rx-violet)", description: "Saved workspace memory" },
]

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

export function ContextInspectorExample() {
  const [extraTurns, setExtraTurns] = React.useState(0)
  const { handOver, pauseProps } = useLivingLoop(() =>
    setExtraTurns((value) => (value >= 6 ? 0 : value + 1)),
  )
  const segments = SEGMENTS.map((segment) =>
    segment.id === "conversation"
      ? { ...segment, tokens: segment.tokens + extraTurns * 3200 }
      : segment,
  )

  return (
    <div className="grid w-full max-w-md gap-3" onClickCapture={handOver} {...pauseProps}>
      <ContextInspector segments={segments} total={200_000} />
      <div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="min-h-11 sm:min-h-7"
          onClick={() => {
            handOver()
            setExtraTurns((value) => Math.min(6, value + 1))
          }}
        >
          Add a turn
        </Button>
      </div>
    </div>
  )
}

export default ContextInspectorExample
