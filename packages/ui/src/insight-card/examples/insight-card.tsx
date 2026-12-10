import * as React from "react"

import { Button } from "@kumi/ui/button"
import { InsightCard } from "@kumi/ui/insight-card"

const PRESETS = [
  { label: "Low", confidence: 32 },
  { label: "Medium", confidence: 58 },
  { label: "High", confidence: 87 },
] as const

export default function InsightCardDemo() {
  const [index, setIndex] = React.useState(2)
  const [acknowledged, setAcknowledged] = React.useState(false)
  const preset = PRESETS[index]

  return (
    <div className="grid w-full max-w-md gap-3">
      <InsightCard
        title="Checkout retries rose after the deploy"
        description="Retry volume climbed 18% in the hour after release 4.2.1, concentrated on one payment gateway region."
        confidence={preset.confidence}
        time="08:42"
        source="RUN #A013F"
        acknowledged={acknowledged}
        onAcknowledge={() => setAcknowledged((v) => !v)}
      />
      <div className="flex flex-wrap items-center gap-2">
        {PRESETS.map((item, i) => (
          <Button
            key={item.label}
            type="button"
            size="xs"
            variant={i === index ? "default" : "outline"}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {item.label} {item.confidence}%
          </Button>
        ))}
        <p className="ml-auto font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
          {acknowledged ? "Acknowledged" : "Pending"} · Conf {preset.confidence}%
        </p>
      </div>
    </div>
  )
}
