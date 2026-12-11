import * as React from "react"

import { ExperimentPanel } from "@kumi/ui/experiment-panel"
import type { ExperimentPanelVariant } from "@kumi/ui/experiment-panel"

/* Deterministic allocation cycle for the living preview: each step keeps the
   total at 100% while the split (and the bar) visibly moves. */
function preset(a: number, b: number, c: number): ExperimentPanelVariant[] {
  return [
    { id: "a", name: "Control A", weight: a, metric: "Conversion", metricValue: "4.1%", tone: "muted" },
    { id: "b", name: "Variant B", weight: b, metric: "Conversion", metricValue: "4.8%", tone: "emerald" },
    { id: "c", name: "Variant C", weight: c, metric: "Conversion", metricValue: "3.9%", tone: "sky" },
  ]
}

const PRESETS: ExperimentPanelVariant[][] = [preset(50, 30, 20), preset(45, 35, 20), preset(45, 30, 25)]

function readout(variants: ExperimentPanelVariant[]) {
  const total = variants.reduce((sum, entry) => sum + entry.weight, 0)
  const b = variants.find((entry) => entry.id === "b")
  return `total=${total}% b=${b?.weight ?? 0}%`
}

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

function ExperimentPanelExample() {
  const [last, setLast] = React.useState("balanced")
  const [presetIndex, setPresetIndex] = React.useState(0)
  const presetRef = React.useRef(0)

  const loop = useLivingLoop(() => {
    presetRef.current = (presetRef.current + 1) % PRESETS.length
    setPresetIndex(presetRef.current)
    setLast(readout(PRESETS[presetRef.current] as ExperimentPanelVariant[]))
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-lg flex-col gap-3">
      <ExperimentPanel
        variants={PRESETS[presetIndex]}
        onWeightsChange={(variants: ExperimentPanelVariant[]) => {
          loop.handOver()
          setLast(readout(variants))
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        LAST CHANGE / {last.toUpperCase()}
      </p>
    </div>
  )
}

export { ExperimentPanelExample }
export default ExperimentPanelExample
