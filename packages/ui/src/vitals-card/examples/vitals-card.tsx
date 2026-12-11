import * as React from "react"

import { VitalsCard } from "@kumi/ui/vitals-card"

const BPM_PRESETS = [72, 84, 96, 68] as const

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

export default function VitalsCardDemo() {
  const [running, setRunning] = React.useState(true)
  const [bpm, setBpm] = React.useState<number>(BPM_PRESETS[0])
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % BPM_PRESETS.length
    setBpm(BPM_PRESETS[indexRef.current])
  })

  return (
    <div {...loop.loopProps} className="grid w-full max-w-sm gap-3">
      <VitalsCard
        bpm={bpm}
        spo2={98}
        temp={36.6}
        running={running}
        onRunningChange={(next) => {
          loop.handOver()
          setRunning(next)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {running ? "MONITORING · ECG SWEEPING" : "HELD · TRACE STATIC"}
      </p>
    </div>
  )
}
