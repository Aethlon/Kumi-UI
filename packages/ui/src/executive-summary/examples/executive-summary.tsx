import * as React from "react"

import { ExecutiveSummary, type ExecutiveMetric } from "@kumi/ui/executive-summary"

const METRICS: ExecutiveMetric[] = [
  { id: "rev", label: "Revenue", value: "$4.2M", delta: "+8% QoQ", trend: "up" },
  { id: "churn", label: "Churn", value: "1.9%", delta: "-0.4pt QoQ", trend: "down" },
  { id: "nps", label: "NPS", value: "52", delta: "Flat QoQ", trend: "flat" },
  { id: "runway", label: "Runway", value: "21 mo", delta: "+2 mo", trend: "up" },
]

export default function ExecutiveSummaryExample() {
  const [opened, setOpened] = React.useState(false)

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <ExecutiveSummary
        title="Q3 executive summary"
        headline="Growth held while churn hit its lowest level this year."
        summary="Two enterprise deals slipped into Q4, but expansion revenue and a cleared support backlog leave the annual target intact."
        metrics={METRICS}
        highlights={[
          "Expansion drove the growth — new logos were flat.",
          "Hiring freeze funds the support expansion.",
        ]}
        meta="Q3 · Updated Thu 17:00"
        onAction={() => setOpened(true)}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {opened ? "Full summary opened" : "Full summary not opened yet"}
      </p>
    </div>
  )
}
