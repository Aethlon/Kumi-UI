import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ModelSelectorPro, type ModelSelectorProModel } from "@kumi/ui/model-selector-pro"

const MODELS: ModelSelectorProModel[] = [
  { value: "flash", label: "Flash", provider: "Aethlon", tier: "Fast", contextWindow: 256_000, inputPricePer1M: 0.15, outputPricePer1M: 0.6, latencyMs: 420 },
  { value: "balanced", label: "Balanced", provider: "Aethlon", tier: "Balanced", contextWindow: 512_000, inputPricePer1M: 1.25, outputPricePer1M: 5, latencyMs: 980 },
  { value: "frontier", label: "Frontier", provider: "North", tier: "Frontier", contextWindow: 1_000_000, inputPricePer1M: 5, outputPricePer1M: 15, latencyMs: 2400 },
  { value: "legacy", label: "Legacy Mini", provider: "North", tier: "Fast", contextWindow: 128_000, inputPricePer1M: 0.3, outputPricePer1M: 1.2, latencyMs: 610, disabled: true },
]

const LOOP_MS = 2800

/* Living demo loop: rotates the selected model every 2.8s so the meta line
   re-stages. Hover/focus pauses it, any pick hands over for good, and reduced
   motion never starts it. */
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

export function ModelSelectorProExample() {
  const [value, setValue] = React.useState("balanced")
  const enabled = MODELS.filter((model) => !model.disabled)
  const { handOver, pauseProps } = useLivingLoop(() =>
    setValue((current) => {
      const index = enabled.findIndex((model) => model.value === current)
      return enabled[(index + 1) % enabled.length]?.value ?? "flash"
    }),
  )

  function nextModel() {
    handOver()
    const index = enabled.findIndex((model) => model.value === value)
    setValue(enabled[(index + 1) % enabled.length]?.value ?? "flash")
  }

  return (
    <div className="grid w-full max-w-md gap-3" {...pauseProps}>
      <ModelSelectorPro
        models={MODELS}
        value={value}
        onValueChange={(next) => {
          handOver()
          setValue(next)
        }}
      />
      <div>
        <Button type="button" variant="outline" size="sm" onClick={nextModel}>
          Next model
        </Button>
      </div>
    </div>
  )
}

export default ModelSelectorProExample
