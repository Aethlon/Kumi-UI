import { useState } from "react"

import { ModelList } from "@kumi/ui/model-list"

const MODELS = [
  { value: "flash", label: "Flash", provider: "Aethlon", tier: "Fast", contextWindow: 256_000, latencyMs: 420, pricePer1M: 0.38 },
  { value: "balanced", label: "Balanced", provider: "Aethlon", tier: "Balanced", contextWindow: 512_000, latencyMs: 980, pricePer1M: 3.13 },
  { value: "frontier", label: "Frontier", provider: "North", tier: "Frontier", contextWindow: 1_000_000, latencyMs: 2400, pricePer1M: 10 },
]

export function ModelListExample() {
  const [selected, setSelected] = useState("balanced")
  const model = MODELS.find((entry) => entry.value === selected)
  return (
    <div className="grid w-full max-w-md gap-3">
      <ModelList models={MODELS} value={selected} onValueChange={(next) => setSelected(next)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        SELECTED / {model?.label.toUpperCase()} · {model?.latencyMs}MS
      </p>
    </div>
  )
}
