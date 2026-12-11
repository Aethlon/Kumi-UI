import * as React from "react"

import { SmartPanel, type SmartPanelState } from "@kumi/ui/smart-panel"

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
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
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
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const STAGES: { state: SmartPanelState; expanded: boolean }[] = [
  { state: "suggested", expanded: true },
  { state: "applied", expanded: true },
  { state: "suggested", expanded: false },
  { state: "dismissed", expanded: true },
]

export default function SmartPanelDemo() {
  const stageRef = React.useRef(0)
  const [state, setState] = React.useState<SmartPanelState>("suggested")
  const [expanded, setExpanded] = React.useState(true)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setState(STAGES[stageRef.current].state)
    setExpanded(STAGES[stageRef.current].expanded)
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-lg">
      <SmartPanel
        title="Checkout retries are still elevated"
        meta="RUN / 0420"
        confidence={0.82}
        insight="Retry volume doubled after the 14:02 config push. The new TTL removed jitter, so clients now retry in lockstep and amplify every slow dependency."
        points={[
          "Restore jitter on the checkout retry policy",
          "Cap attempts at three with exponential backoff",
          "Watch p95 latency for one peak cycle before closing",
        ]}
        state={state}
        expanded={expanded}
        onExpandedChange={(next) => {
          loop.handOver()
          setExpanded(next)
        }}
        onApply={() => {
          loop.handOver()
          setState("applied")
        }}
        onDismiss={() => {
          loop.handOver()
          setState("dismissed")
        }}
        onUndo={() => {
          loop.handOver()
          setState("suggested")
        }}
      />
    </div>
  )
}
