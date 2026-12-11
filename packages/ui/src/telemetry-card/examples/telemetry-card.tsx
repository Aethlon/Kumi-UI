import * as React from "react"

import { TelemetryCard } from "@kumi/ui/telemetry-card"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. The card itself also ticks;
   the loop cycles its starting window between calm and warning loads. */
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

const STAGES = [
  { value: 64, word: "Normal load" },
  { value: 88, word: "Warning load" },
  { value: 52, word: "Cooling down" },
] as const

export default function TelemetryCardDemo() {
  const [running, setRunning] = React.useState(true)
  const [last, setLast] = React.useState("—")
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage % STAGES.length]

  return (
    <div {...loop.loopProps} className="grid w-full max-w-sm gap-3">
      <TelemetryCard
        key={stage}
        label="CPU load"
        value={current.value}
        unit="%"
        min={0}
        max={100}
        warnAt={85}
        running={running}
        onRunningChange={(next) => {
          loop.handOver()
          setRunning(next)
        }}
        onTick={(value, tick) => setLast(`${value}% · T+${String(tick).padStart(4, "0")}`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {current.word.toUpperCase()} · LAST TICK {last}
      </p>
    </div>
  )
}
