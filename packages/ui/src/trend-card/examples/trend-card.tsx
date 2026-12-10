import * as React from "react"

import { Button } from "@kumi/ui/button"
import { TrendCard, type TrendDirection } from "@kumi/ui/trend-card"

const SCENARIOS: {
  direction: TrendDirection
  value: string
  deltaPercent: number
  data: number[]
}[] = [
  {
    direction: "up",
    value: "1,284",
    deltaPercent: 12.4,
    data: [900, 960, 1010, 1080, 1140, 1190, 1240, 1284],
  },
  {
    direction: "down",
    value: "842",
    deltaPercent: -6.8,
    data: [980, 950, 965, 920, 905, 880, 860, 842],
  },
  {
    direction: "flat",
    value: "517",
    deltaPercent: 0.3,
    data: [510, 518, 512, 520, 515, 519, 514, 517],
  },
]

export default function TrendCardDemo() {
  const [index, setIndex] = React.useState(0)
  const scenario = SCENARIOS[index]

  return (
    <div className="grid w-full max-w-md gap-3">
      <TrendCard
        label="Active trials"
        value={scenario.value}
        unit="accounts"
        direction={scenario.direction}
        deltaPercent={scenario.deltaPercent}
        deltaLabel="vs last week"
        period="7D"
        data={scenario.data}
        time="08:42"
      />
      <div className="flex flex-wrap items-center gap-2">
        {SCENARIOS.map((item, i) => (
          <Button
            key={item.direction}
            type="button"
            size="xs"
            variant={i === index ? "default" : "outline"}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className="capitalize"
          >
            {item.direction}
          </Button>
        ))}
        <p className="ml-auto font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
          {scenario.direction} · {scenario.deltaPercent}%
        </p>
      </div>
    </div>
  )
}
