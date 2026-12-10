import { useState } from "react"

import { Button } from "@kumi/ui/button"
import { ModelSelectorPro, type ModelSelectorProModel } from "@kumi/ui/model-selector-pro"

const MODELS: ModelSelectorProModel[] = [
  { value: "flash", label: "Flash", provider: "Aethlon", tier: "Fast", contextWindow: 256_000, inputPricePer1M: 0.15, outputPricePer1M: 0.6, latencyMs: 420 },
  { value: "balanced", label: "Balanced", provider: "Aethlon", tier: "Balanced", contextWindow: 512_000, inputPricePer1M: 1.25, outputPricePer1M: 5, latencyMs: 980 },
  { value: "frontier", label: "Frontier", provider: "North", tier: "Frontier", contextWindow: 1_000_000, inputPricePer1M: 5, outputPricePer1M: 15, latencyMs: 2400 },
  { value: "legacy", label: "Legacy Mini", provider: "North", tier: "Fast", contextWindow: 128_000, inputPricePer1M: 0.3, outputPricePer1M: 1.2, latencyMs: 610, disabled: true },
]

export function ModelSelectorProExample() {
  const [value, setValue] = useState("balanced")

  function nextModel() {
    const enabled = MODELS.filter((model) => !model.disabled)
    const enabledIndex = enabled.findIndex((model) => model.value === value)
    setValue(enabled[(enabledIndex + 1) % enabled.length]?.value ?? "flash")
  }

  return (
    <div className="grid w-full max-w-md gap-3">
      <ModelSelectorPro models={MODELS} value={value} onValueChange={(next) => setValue(next)} />
      <div>
        <Button type="button" variant="outline" size="sm" onClick={nextModel}>
          Next model
        </Button>
      </div>
    </div>
  )
}
