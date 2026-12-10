import * as React from "react"

import { Button } from "@kumi/ui/button"
import { FindingCard, type FindingSeverity } from "@kumi/ui/finding-card"

const SEVERITIES: FindingSeverity[] = ["info", "warning", "critical"]

const COPY: Record<FindingSeverity, { title: string; description: string }> = {
  info: {
    title: "Cache hit rate dipped slightly",
    description: "Hit rate fell to 91% during the morning peak; well within tolerance.",
  },
  warning: {
    title: "Checkout retries rose after deploy",
    description: "Retry volume climbed 18% in one gateway region after release 4.2.1.",
  },
  critical: {
    title: "Payment webhook deliveries failing",
    description: "Three consecutive deliveries returned 5xx; orders may be stuck unpaid.",
  },
}

export default function FindingCardDemo() {
  const [severity, setSeverity] = React.useState<FindingSeverity>("warning")
  const [acknowledged, setAcknowledged] = React.useState(false)

  return (
    <div className="grid w-full max-w-md gap-3">
      <FindingCard
        title={COPY[severity].title}
        description={COPY[severity].description}
        severity={severity}
        time="08:42"
        source="RUN #A013F"
        evidenceHref="#evidence"
        acknowledged={acknowledged}
        onAcknowledge={() => setAcknowledged((v) => !v)}
      />
      <div className="flex flex-wrap items-center gap-2">
        {SEVERITIES.map((item) => (
          <Button
            key={item}
            type="button"
            size="xs"
            variant={item === severity ? "default" : "outline"}
            aria-pressed={item === severity}
            onClick={() => {
              setSeverity(item)
              setAcknowledged(false)
            }}
            className="capitalize"
          >
            {item}
          </Button>
        ))}
        <p className="ml-auto font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
          {severity} · {acknowledged ? "ack" : "open"}
        </p>
      </div>
    </div>
  )
}
