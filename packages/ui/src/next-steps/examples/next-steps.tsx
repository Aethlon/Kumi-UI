import * as React from "react"

import { Button } from "@kumi/ui/button"
import { NextSteps, type NextStep } from "@kumi/ui/next-steps"

const STEPS: NextStep[] = [
  {
    id: "owner",
    label: "Assign an owner",
    detail: "One name, not a team alias.",
    meta: "Mina · today",
  },
  {
    id: "note",
    label: "Draft the rollout note",
    detail: "What changes, who is affected, how to roll back.",
  },
  {
    id: "flag",
    label: "Ship behind the feature flag",
    meta: "Fri · 10:00",
  },
  {
    id: "review",
    label: "Review metrics after 24h",
    detail: "Compare against the baseline captured Monday.",
    meta: "Mon · 09:00",
  },
]

export default function NextStepsExample() {
  const [completed, setCompleted] = React.useState<string[]>([])
  const [runId, setRunId] = React.useState(0)

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <NextSteps
        key={runId}
        title="Next steps"
        subtitle="From the launch review — tick steps off as they land."
        steps={STEPS}
        onToggle={(_step, done, ids) => {
          void done
          setCompleted(ids)
        }}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={completed.length === 0}
          onClick={() => {
            setCompleted([])
            setRunId((value) => value + 1)
          }}
          className="min-h-10 sm:min-h-7"
        >
          Reset steps
        </Button>
        <p
          aria-live="polite"
          className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
        >
          {completed.length} of {STEPS.length} complete
        </p>
      </div>
    </div>
  )
}
