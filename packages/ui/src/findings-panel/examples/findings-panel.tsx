import * as React from "react"

import { FindingsPanel, type FindingsPanelItem } from "@kumi/ui/findings-panel"

const FINDINGS: FindingsPanelItem[] = [
  {
    id: "f1",
    title: "Payment webhook deliveries failing",
    description: "Three consecutive deliveries returned 5xx.",
    severity: "critical",
    time: "08:12",
    source: "RUN #A013F",
    evidenceHref: "#evidence",
  },
  {
    id: "f2",
    title: "Checkout retries rose after deploy",
    description: "Retry volume climbed 18% in one gateway region.",
    severity: "warning",
    time: "08:42",
    source: "RUN #A013F",
    evidenceHref: "#evidence",
  },
  {
    id: "f3",
    title: "Stale feature flags detected",
    description: "Four flags untouched for 30 days.",
    severity: "warning",
    time: "09:05",
    source: "RUN #A0142",
  },
  {
    id: "f4",
    title: "Cache hit rate dipped slightly",
    description: "91% during the morning peak; within tolerance.",
    severity: "info",
    time: "09:30",
    source: "RUN #A0144",
  },
  {
    id: "f5",
    title: "Nightly report completed 4m early",
    severity: "info",
    time: "06:00",
    source: "RUN #A0120",
  },
]

export default function FindingsPanelDemo() {
  const [lastAck, setLastAck] = React.useState("none")

  return (
    <div className="grid w-full max-w-xl gap-3">
      <FindingsPanel
        title="Findings"
        subtitle="Grouped by severity, latest run"
        findings={FINDINGS}
        onAcknowledge={(id, ack) => setLastAck(`${id} ${ack ? "acknowledged" : "reopened"}`)}
      />
      <p className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
        Last action: {lastAck}
      </p>
    </div>
  )
}
