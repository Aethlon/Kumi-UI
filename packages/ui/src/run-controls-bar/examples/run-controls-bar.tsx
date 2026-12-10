import * as React from "react"

import { RunControlsBar } from "@kumi/ui/run-controls-bar"
import type { RunControlsBarState } from "@kumi/ui/run-controls-bar"

const STATES: RunControlsBarState[] = ["running", "paused", "stopped"]

/* Living demo: a calm autoplay of the primary state change. Pauses on
   hover/focus, hands over permanently on first interaction, and renders a
   static representative state under reduced motion. Deterministic; the
   timer is cleaned up on unmount. */
function useLivingLoop(
  count: number,
  options: { initial?: number; intervalMs?: number; pauseOnFocus?: boolean } = {},
) {
  const { initial = 0, intervalMs = 2600, pauseOnFocus = true } = options
  const [frame, setFrame] = React.useState(initial)
  const [held, setHeld] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reducedMotion = React.useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  )
  React.useEffect(() => {
    if (reducedMotion || held || handedOver || count <= 1) return
    const timer = window.setInterval(() => setFrame((value) => value + 1), intervalMs)
    return () => window.clearInterval(timer)
  }, [reducedMotion, held, handedOver, count, intervalMs])
  return {
    frame: reducedMotion ? initial : frame % count,
    live: !reducedMotion && !handedOver,
    held,
    takeOver: () => setHandedOver(true),
    wrapperProps: {
      onMouseEnter: () => setHeld(true),
      onMouseLeave: () => setHeld(false),
      ...(pauseOnFocus
        ? { onFocus: () => setHeld(true), onBlur: () => setHeld(false) }
        : {}),
      onPointerDown: () => setHandedOver(true),
      onKeyDown: () => setHandedOver(true),
    },
  }
}

export default function RunControlsBarDemo() {
  const living = useLivingLoop(STATES.length)
  const [manual, setManual] = React.useState<RunControlsBarState | null>(null)
  const [restarts, setRestarts] = React.useState(0)
  const state = manual ?? STATES[living.frame]

  return (
    <div {...living.wrapperProps} className="flex w-full min-w-0 flex-col gap-3">
      <RunControlsBar
        key={living.frame}
        runId="RUN-0420"
        initialState={STATES[living.frame]}
        onStateChange={(next) => {
          living.takeOver()
          setManual(next)
        }}
        onRestart={() => {
          living.takeOver()
          setManual("running")
          setRestarts((n) => n + 1)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        STATE / {state.toUpperCase()} · RESTARTS {restarts}
      </p>
    </div>
  )
}
