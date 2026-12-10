import * as React from "react"

import { Button } from "@kumi/ui/button"
import { PlanProgress } from "@kumi/ui/plan-progress"

const STEPS = [
  "Explore repository",
  "Identify affected files",
  "Generate implementation plan",
  "Implement changes",
  "Validate and review",
]

export default function PlanProgressDemo() {
  const [done, setDone] = React.useState(2)
  const complete = done >= STEPS.length

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <PlanProgress
        title="Checkout refactor"
        done={done}
        total={STEPS.length}
        currentStep={complete ? "All steps complete" : STEPS[done]}
      />
      <div className="flex gap-2">
        <Button
          size="sm"
          disabled={complete}
          onClick={() => setDone((value) => Math.min(STEPS.length, value + 1))}
        >
          Advance step
        </Button>
        <Button
          size="sm"
          variant="secondary"
          disabled={done === 0}
          onClick={() => setDone(0)}
        >
          Reset
        </Button>
      </div>
    </div>
  )
}
