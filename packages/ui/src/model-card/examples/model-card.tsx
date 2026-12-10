import { useState } from "react"

import { ModelCard, type ModelCardModel } from "@kumi/ui/model-card"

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
  const [selected, setSelected] = useState("flash")
  return (
    <div className="grid w-full gap-3 sm:grid-cols-2">
      {MODELS.map((model) => (
        <ModelCard
          key={model.value}
          model={model}
          selected={selected === model.value}
          onSelect={(next) => setSelected(next.value ?? "")}
        />
      ))}
    </div>
  )
}
