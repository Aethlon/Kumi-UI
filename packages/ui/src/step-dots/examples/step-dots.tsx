import * as React from "react"

import { Button } from "@kumi/ui/button"

import { StepDots, type StepDotsStep } from "@kumi/ui/step-dots"

const STEPS: StepDotsStep[] = [
  { id: "queuing", label: "Queuing", description: "Waiting for a free engine slot." },
  { id: "asking", label: "Asking engines", description: "Sending the question to each selected engine." },
  { id: "claims", label: "Checking claims", description: "Cross-checking sourced claims against the answers." },
  { id: "report", label: "Report ready", description: "The cited report is ready to read." },
]

function StepDotsExample() {
  const [current, setCurrent] = React.useState(1)

  const step = STEPS[current]

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <StepDots steps={STEPS} current={current} onStepChange={setCurrent} />
      <p aria-live="polite" className="text-sm font-normal text-muted-foreground">
        {step.label}: {step.description}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setCurrent((value) => Math.max(0, value - 1))}
          disabled={current === 0}
          className="min-h-11"
        >
          Previous
        </Button>
        <Button
          type="button"
          size="sm"
          onClick={() => setCurrent((value) => Math.min(STEPS.length - 1, value + 1))}
          disabled={current === STEPS.length - 1}
          className="min-h-11"
        >
          Next
        </Button>
      </div>
    </div>
  )
}

export default StepDotsExample
