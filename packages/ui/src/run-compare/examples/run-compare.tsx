import * as React from "react"

import { Button } from "@kumi/ui/button"
import { RunCompare, type RunCompareSide } from "@kumi/ui/run-compare"

const BASELINE: RunCompareSide = {
  id: "RUN-0417",
  label: "Baseline",
  steps: 14,
  tokens: 61300,
  cost: 0.61,
  durationSeconds: 128,
}

const CANDIDATES: RunCompareSide[] = [
  { id: "RUN-0420", label: "Candidate A", steps: 12, tokens: 48210, cost: 0.48, durationSeconds: 108 },
  { id: "RUN-0421", label: "Candidate B", steps: 15, tokens: 55900, cost: 0.55, durationSeconds: 121 },
]

export default function RunCompareDemo() {
  const [index, setIndex] = React.useState(0)
  const candidate = CANDIDATES[index]

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <RunCompare left={BASELINE} right={candidate} subtitle="Same prompt, two runs" />
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setIndex((i) => (i + 1) % CANDIDATES.length)}
        >
          Swap candidate
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          RIGHT / {candidate.id}
        </p>
      </div>
    </div>
  )
}
