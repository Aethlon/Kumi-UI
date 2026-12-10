import * as React from "react"

import { Button } from "@kumi/ui/button"
import { StepNav } from "@kumi/ui/step-nav"

const steps = [
  { id: "account", label: "Account", description: "Name and email" },
  { id: "profile", label: "Profile", description: "Workspace details" },
  { id: "review", label: "Review", description: "Confirm and finish" },
]

export default function StepNavExample() {
  const [current, setCurrent] = React.useState(1)

  return (
    <div className="flex w-full max-w-lg flex-col gap-5">
      <StepNav steps={steps} current={current} onStepClick={(index) => setCurrent(index)} />
      <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        STEP {String(current + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")} -{" "}
        {steps[current]?.label.toUpperCase()}
      </p>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={current === 0}
          onClick={() => setCurrent((value) => Math.max(0, value - 1))}
        >
          Back
        </Button>
        <Button
          size="sm"
          disabled={current === steps.length - 1}
          onClick={() => setCurrent((value) => Math.min(steps.length - 1, value + 1))}
        >
          Continue
        </Button>
        <span className="self-center text-xs font-normal text-muted-foreground">
          Completed steps are clickable.
        </span>
      </div>
    </div>
  )
}

export { StepNavExample }
