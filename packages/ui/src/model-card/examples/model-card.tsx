import * as React from "react"

import { ModelCard, type ModelCardModel } from "@kumi/ui/model-card"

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

const MODELS: ModelCardModel[] = [
  {
    value: "flash",
    label: "Flash",
    provider: "Aethlon",
    tier: "Fast",
    description: "Everyday turns, summaries, and cheap routing.",
    contextWindow: 256_000,
    contextScale: 1_000_000,
    inputPricePer1M: 0.15,
    outputPricePer1M: 0.6,
    latencyMs: 420,
    qualityScore: 78,
    tags: ["Streaming", "Tools"],
  },
  {
    value: "frontier",
    label: "Frontier",
    provider: "North",
    tier: "Frontier",
    description: "Hard reasoning over long documents and codebases.",
    contextWindow: 1_000_000,
    contextScale: 1_000_000,
    inputPricePer1M: 5,
    outputPricePer1M: 15,
    latencyMs: 2400,
    qualityScore: 96,
    tags: ["Reasoning", "Vision"],
  },
]

export function ModelCardExample() {
  const [tick, setTick] = React.useState(0)
  const [selected, setSelected] = React.useState<string | null>(null)
  const loop = useLivingLoop(() => setTick((value) => value + 1))
  const active = selected ?? MODELS[tick % MODELS.length]!.value

  return (
    <div className="grid w-full gap-3 sm:grid-cols-2" {...loop.pauseProps}>
      {MODELS.map((model) => (
        <ModelCard
          key={model.value}
          model={model}
          selected={active === model.value}
          onSelect={(next) => {
            loop.engage()
            setSelected(next.value ?? "")
          }}
        />
      ))}
    </div>
  )
}

export default ModelCardExample
