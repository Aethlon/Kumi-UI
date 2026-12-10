import { useState } from "react"

import { ForecastPanel, type ForecastPoint } from "@kumi/ui/forecast-panel"

import { Button } from "../../button/button"

const WEEK: ForecastPoint[] = [
  { label: "Mon", value: 42, low: 36, high: 49, confidence: 88 },
  { label: "Tue", value: 45, low: 38, high: 53, confidence: 84 },
  { label: "Wed", value: 41, low: 33, high: 50, confidence: 79 },
]

const MONTH: ForecastPoint[] = [
  { label: "Week 1", value: 38, low: 30, high: 47, confidence: 82 },
  { label: "Week 2", value: 47, low: 39, high: 56, confidence: 74 },
  { label: "Week 3", value: 44, low: 35, high: 54, confidence: 68 },
  { label: "Week 4", value: 52, low: 42, high: 63, confidence: 61 },
]

export function ForecastPanelExample() {
  const [horizon, setHorizon] = useState<"week" | "month">("week")
  return (
    <div className="grid w-full max-w-md gap-3">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Forecast horizon">
        <Button
          type="button"
          size="sm"
          variant={horizon === "week" ? "default" : "outline"}
          aria-pressed={horizon === "week"}
          onClick={() => setHorizon("week")}
        >
          7 days
        </Button>
        <Button
          type="button"
          size="sm"
          variant={horizon === "month" ? "default" : "outline"}
          aria-pressed={horizon === "month"}
          onClick={() => setHorizon("month")}
        >
          30 days
        </Button>
      </div>
      <ForecastPanel
        title={horizon === "week" ? "Demand forecast" : "Monthly forecast"}
        unit="k"
        points={horizon === "week" ? WEEK : MONTH}
      />
    </div>
  )
}

export default ForecastPanelExample
