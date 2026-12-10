import * as React from "react"

import { ModelList } from "@kumi/ui/model-list"

const MODELS = [
  { value: "flash", label: "Flash", provider: "Aethlon", tier: "Fast", contextWindow: 256_000, latencyMs: 420, pricePer1M: 0.38 },
  { value: "balanced", label: "Balanced", provider: "Aethlon", tier: "Balanced", contextWindow: 512_000, latencyMs: 980, pricePer1M: 3.13 },
  { value: "frontier", label: "Frontier", provider: "North", tier: "Frontier", contextWindow: 1_000_000, latencyMs: 2400, pricePer1M: 10 },
]

const ORDER = MODELS.map((model) => model.value)
const LOOP_MS = 2600

/* Living demo loop: rotates the selected model every 2.6s. Hover/focus pauses
   it, any selection hands over for good, and reduced motion never starts it. */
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

export function ModelListExample() {
  const [selected, setSelected] = React.useState("balanced")
  const { handOver, pauseProps } = useLivingLoop(() =>
    setSelected((value) => ORDER[(ORDER.indexOf(value) + 1) % ORDER.length] ?? ORDER[0]!),
  )
  const model = MODELS.find((entry) => entry.value === selected)
  return (
    <div className="grid w-full max-w-md gap-3" {...pauseProps}>
      <ModelList
        models={MODELS}
        value={selected}
        onValueChange={(next) => {
          handOver()
          setSelected(next)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        SELECTED / {model?.label.toUpperCase()} · {model?.latencyMs}MS
      </p>
    </div>
  )
}

export default ModelListExample
