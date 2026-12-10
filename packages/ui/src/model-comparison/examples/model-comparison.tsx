import { useState } from "react"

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

export function ModelComparisonExample() {
  const [threeWay, setThreeWay] = useState(false)
  const models = threeWay ? [FLASH, BALANCED, FRONTIER] : [FLASH, FRONTIER]
  return (
    <div className="grid w-full max-w-xl gap-3">
      <ModelComparison models={models} />
      <div>
        <Button type="button" variant="outline" size="sm" aria-pressed={threeWay} onClick={() => setThreeWay((v) => !v)}>
          {threeWay ? "Compare two models" : "Add Balanced to compare"}
        </Button>
      </div>
    </div>
  )
}

export default ModelComparisonExample
