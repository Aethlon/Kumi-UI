import * as React from "react"

import { RunTrace, type RunTraceSpan } from "@kumi/ui/run-trace"

const SPANS: RunTraceSpan[] = [
  { label: "run", start: 0, duration: 92, tone: "mono", meta: "9.2s" },
  { label: "plan", start: 2, duration: 14, depth: 1, tone: "sky", meta: "1.4s" },
  { label: "retrieve", start: 18, duration: 30, depth: 1, tone: "violet", meta: "3.0s" },
  { label: "draft", start: 50, duration: 28, depth: 1, tone: "emerald", meta: "2.8s" },
  { label: "verify", start: 80, duration: 12, depth: 1, tone: "amber", meta: "1.2s" },
]

export default function RunTraceDemo() {
  const [span, setSpan] = React.useState("none")

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <RunTrace spans={SPANS} subtitle="RUN-0420" onSelect={(next) => setSpan(next.label)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {span.toUpperCase()}
      </p>
    </div>
  )
}
