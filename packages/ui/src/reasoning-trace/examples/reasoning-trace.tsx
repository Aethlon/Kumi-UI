import * as React from "react"

import { ReasoningTrace } from "@kumi/ui/reasoning-trace"
import type { ReasoningTraceStep } from "@kumi/ui/reasoning-trace"

const STEPS: ReasoningTraceStep[] = [
  {
    id: "s1",
    label: "Parse the question and pin constraints",
    detail: "Scoped to semantic tokens; excluded archived examples from the search index.",
    elapsedMs: 240,
    status: "done",
  },
  {
    id: "s2",
    label: "Retrieve candidate chunks",
    detail: "Embedded query, pulled 24 chunks, reranked to 8 above threshold.",
    elapsedMs: 412,
    status: "done",
  },
  {
    id: "s3",
    label: "Cross-check claims against sources",
    detail: "Two claims verified against the token guide; one statement needs a second source.",
    elapsedMs: 1280,
    status: "active",
  },
  {
    id: "s4",
    label: "Draft the grounded answer",
    elapsedMs: 0,
    status: "pending",
  },
]

export default function ReasoningTraceDemo() {
  const [last, setLast] = React.useState("none")

  return (
    <div className="grid w-full max-w-md gap-3">
      <ReasoningTrace
        steps={STEPS}
        onStepSelect={(step) => setLast(step.id)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST STEP / {last.toUpperCase()}
      </p>
    </div>
  )
}
