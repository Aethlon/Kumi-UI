import * as React from "react"

import { InterventionPanel, type InterventionState } from "@kumi/ui/intervention-panel"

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

const STEP: Record<InterventionState, string> = {
  running: "STEP 3 OF 8 · FETCH_TELEMETRY",
  paused: "STEP 3 OF 8 · HELD",
  waiting: "STEP 3 OF 8 · AWAITING OPERATOR",
}

export function InterventionPanelExample() {
  const [state, setState] = React.useState<InterventionState>("running")
  const [log, setLog] = React.useState("No action yet")
  const loop = useLivingLoop(() =>
    setState((current) =>
      current === "running" ? "paused" : current === "paused" ? "waiting" : "running",
    ),
  )

  return (
    <div
      className="grid w-full max-w-md gap-3"
      {...loop.pauseProps}
      onPointerDown={loop.engage}
      onKeyDown={loop.engage}
    >
      <InterventionPanel
        title="Deploy relay"
        description="Operator controls for the live run."
        state={state}
        stepLabel={STEP[state]}
        defaultNote="Throttle writes above 80% fan-out."
        onStateChange={(next) => {
          setState(next)
          setLog(`Last action: ${next}`)
        }}
        onSaveNote={(note) => setLog(`Last action: saved note (${note.length} chars)`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">{log}</p>
    </div>
  )
}

export default InterventionPanelExample
