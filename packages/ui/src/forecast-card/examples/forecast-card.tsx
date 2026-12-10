import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ForecastCard } from "@kumi/ui/forecast-card"

const SCENARIOS = [
  { label: "Base case", predictedValue: 1240, low: 980, high: 1510, confidence: 78 },
  { label: "Upside", predictedValue: 1560, low: 1320, high: 1840, confidence: 64 },
  { label: "Downside", predictedValue: 910, low: 640, high: 1140, confidence: 71 },
] as const

function formatUsers(value: number) {
  return new Intl.NumberFormat("en-US").format(Math.round(value))
}

export default function ForecastCardDemo() {
  const [index, setIndex] = React.useState(0)
  const scenario = SCENARIOS[index]

  return (
    <div className="grid w-full max-w-md gap-3">
      <ForecastCard
        title="Active trials forecast"
        predictedValue={scenario.predictedValue}
        low={scenario.low}
        high={scenario.high}
        unit="accounts"
        horizon="NEXT 7D"
        confidence={scenario.confidence}
        formatValue={formatUsers}
        time="08:42"
      />
      <div className="flex flex-wrap items-center gap-2">
        {SCENARIOS.map((item, i) => (
          <Button
            key={item.label}
            type="button"
            size="xs"
            variant={i === index ? "default" : "outline"}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {item.label}
          </Button>
        ))}
        <p className="ml-auto font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
          Conf {scenario.confidence}%
        </p>
      </div>
    </div>
  )
}
