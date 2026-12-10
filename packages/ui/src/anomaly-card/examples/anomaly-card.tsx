import * as React from "react"

import { Button } from "@kumi/ui/button"
import { AnomalyCard, type AnomalyTone } from "@kumi/ui/anomaly-card"

const SCENARIOS: {
  tone: AnomalyTone
  title: string
  observed: string
  expected: string
  deviationPercent: number
  data: number[]
}[] = [
  {
    tone: "info",
    title: "Morning peak arrived 12 minutes early",
    observed: "09:48",
    expected: "10:00",
    deviationPercent: -2.1,
    data: [40, 44, 41, 47, 45, 49, 46, 48],
  },
  {
    tone: "warning",
    title: "Checkout latency above baseline",
    observed: "486 ms",
    expected: "352 ms",
    deviationPercent: 38.2,
    data: [300, 315, 340, 330, 365, 410, 445, 486],
  },
  {
    tone: "critical",
    title: "Error rate spiked on payments",
    observed: "4.9%",
    expected: "0.8%",
    deviationPercent: 512.5,
    data: [0.7, 0.8, 0.9, 1.4, 2.6, 3.8, 4.4, 4.9],
  },
]

export default function AnomalyCardDemo() {
  const [index, setIndex] = React.useState(1)
  const [acknowledged, setAcknowledged] = React.useState(false)
  const scenario = SCENARIOS[index]

  return (
    <div className="grid w-full max-w-md gap-3">
      <AnomalyCard
        title={scenario.title}
        description="The observed series diverged from the expected band; review before the next run."
        tone={scenario.tone}
        metricLabel="Observed"
        observed={scenario.observed}
        expected={scenario.expected}
        deviationPercent={scenario.deviationPercent}
        data={scenario.data}
        time="08:42"
        acknowledged={acknowledged}
        onAcknowledge={() => setAcknowledged((v) => !v)}
      />
      <div className="flex flex-wrap items-center gap-2">
        {SCENARIOS.map((item, i) => (
          <Button
            key={item.tone}
            type="button"
            size="xs"
            variant={i === index ? "default" : "outline"}
            aria-pressed={i === index}
            onClick={() => {
              setIndex(i)
              setAcknowledged(false)
            }}
            className="capitalize"
          >
            {item.tone}
          </Button>
        ))}
        <p className="ml-auto font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
          {scenario.deviationPercent}% · {acknowledged ? "ack" : "open"}
        </p>
      </div>
    </div>
  )
}
