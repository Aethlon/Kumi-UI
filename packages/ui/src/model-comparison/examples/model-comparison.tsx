import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ModelComparison, type ModelComparisonModel } from "@kumi/ui/model-comparison"

const FLASH: ModelComparisonModel = {
  id: "flash",
  label: "Flash",
  provider: "Aethlon",
  contextWindow: 256_000,
  inputPricePer1M: 0.15,
  outputPricePer1M: 0.6,
  latencyMs: 420,
  quality: 78,
}
const FRONTIER: ModelComparisonModel = {
  id: "frontier",
  label: "Frontier",
  provider: "North",
  contextWindow: 1_000_000,
  inputPricePer1M: 5,
  outputPricePer1M: 15,
  latencyMs: 2400,
  quality: 96,
}
const BALANCED: ModelComparisonModel = {
  id: "balanced",
  label: "Balanced",
  provider: "Aethlon",
  contextWindow: 512_000,
  inputPricePer1M: 1.25,
  outputPricePer1M: 5,
  latencyMs: 980,
  quality: 88,
}

const LOOP_MS = 2800

/* Living demo loop: adds/removes the third model every 2.8s so best-in-row
   marks move. Hover/focus pauses it, any user action hands over for good, and
   reduced motion never starts it. */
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

export function ModelComparisonExample() {
  const [threeWay, setThreeWay] = React.useState(false)
  const { handOver, pauseProps } = useLivingLoop(() => setThreeWay((value) => !value))
  const models = threeWay ? [FLASH, BALANCED, FRONTIER] : [FLASH, FRONTIER]
  return (
    <div className="grid w-full max-w-xl gap-3" {...pauseProps}>
      <ModelComparison models={models} />
      <div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-pressed={threeWay}
          onClick={() => {
            handOver()
            setThreeWay((value) => !value)
          }}
        >
          {threeWay ? "Compare two models" : "Add Balanced to compare"}
        </Button>
      </div>
    </div>
  )
}

export default ModelComparisonExample
