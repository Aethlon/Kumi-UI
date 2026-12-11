import * as React from "react"

import { PulseGraph } from "@kumi/ui/pulse-graph"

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

export default function PulseGraphDemo() {
  const [running, setRunning] = React.useState(true)
  const [calm, setCalm] = React.useState(false)
  const loop = useLivingLoop(() => {
    setCalm((value) => !value)
  })
  const bpm = calm ? 58 : 84

  return (
    <div {...loop.loopProps} className="grid w-full max-w-xl gap-3">
      <PulseGraph
        running={running}
        onRunningChange={(next) => {
          loop.handOver()
          setRunning(next)
        }}
        bpm={bpm}
        animated={!calm}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase tabular-nums">
        {running ? "Signal traveling" : "Signal frozen"} - {bpm} BPM - {calm ? "Calm" : "Alert"}
      </p>
    </div>
  )
}
