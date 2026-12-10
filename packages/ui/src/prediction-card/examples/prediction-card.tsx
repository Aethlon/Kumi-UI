import { useState } from "react"

import { PredictionCard } from "@kumi/ui/prediction-card"

import { Button } from "../../button/button"

export function PredictionCardExample() {
  const [ack, setAck] = useState(false)
  const [scenario, setScenario] = useState<"base" | "sharp">("base")
  const sharp = scenario === "sharp"
  return (
    <div className="grid w-full max-w-md gap-3">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Prediction scenario">
        <Button
          type="button"
          size="sm"
          variant={!sharp ? "default" : "outline"}
          aria-pressed={!sharp}
          onClick={() => {
            setScenario("base")
            setAck(false)
          }}
        >
          Base case
        </Button>
        <Button
          type="button"
          size="sm"
          variant={sharp ? "default" : "outline"}
          aria-pressed={sharp}
          onClick={() => {
            setScenario("sharp")
            setAck(false)
          }}
        >
          Sharpened signals
        </Button>
      </div>
      <PredictionCard
        label="Churn risk"
        value={sharp ? "12%" : "18%"}
        confidence={sharp ? 91 : 64}
        model="gbm-v4"
        horizon="next 30d"
        trend={sharp ? "down" : "up"}
        summary={sharp ? "Signals sharpened after the latest cohort landed." : "Early signals, still widening."}
        acknowledged={ack}
        onAcknowledge={() => setAck(true)}
      />
      <PredictionCard label="Capacity need" value="1,240" unit="req/s" confidence={77} model="linreg-v2" horizon="next 7d" />
    </div>
  )
}

export default PredictionCardExample
