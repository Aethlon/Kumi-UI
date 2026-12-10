import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SignalCard, type SignalStatus } from "@kumi/ui/signal-card"

const SCENARIOS: {
  status: SignalStatus
  value: string
  delta: number
  invertDelta?: boolean
  data: number[]
  label: string
}[] = [
  {
    status: "healthy",
    value: "184",
    delta: -8.2,
    invertDelta: true,
    data: [240, 228, 221, 210, 205, 198, 192, 184],
    label: "ms p95",
  },
  {
    status: "warning",
    value: "312",
    delta: 14.6,
    invertDelta: true,
    data: [190, 205, 198, 230, 244, 268, 291, 312],
    label: "ms p95",
  },
  {
    status: "critical",
    value: "486",
    delta: 38.9,
    invertDelta: true,
    data: [220, 260, 310, 355, 390, 425, 455, 486],
    label: "ms p95",
  },
]

export default function SignalCardDemo() {
  const [index, setIndex] = React.useState(0)
  const scenario = SCENARIOS[index]

  return (
    <div className="grid w-full max-w-md gap-3">
      <SignalCard
        label="Checkout latency"
        value={scenario.value}
        unit={scenario.label}
        delta={scenario.delta}
        deltaSuffix="%"
        invertDelta={scenario.invertDelta}
        status={scenario.status}
        data={scenario.data}
        time="08:42"
      />
      <div className="flex flex-wrap items-center gap-2">
        {SCENARIOS.map((item, i) => (
          <Button
            key={item.status}
            type="button"
            size="xs"
            variant={i === index ? "default" : "outline"}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className="capitalize"
          >
            {item.status}
          </Button>
        ))}
        <p className="ml-auto font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
          Delta {scenario.delta}%
        </p>
      </div>
    </div>
  )
}
