import * as React from "react"

import { PlanProgress } from "@kumi/ui/plan-progress"
import { PlanSteps, type PlanStep } from "@kumi/ui/plan-steps"

const INITIAL: PlanStep[] = [
  { id: "s1", label: "Explore repository", state: "done", detail: "0.8s" },
  { id: "s2", label: "Identify affected files", state: "done", detail: "1.1s" },
  { id: "s3", label: "Generate implementation plan", state: "running" },
  { id: "s4", label: "Implement changes", state: "pending" },
  { id: "s5", label: "Validate and review", state: "pending" },
]

export default function PlanStepsDemo() {
  const [steps, setSteps] = React.useState(INITIAL)
  const done = steps.filter((step) => step.state === "done").length
  const current = steps.find((step) => step.state === "running") ?? steps.find((step) => step.state === "pending")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <PlanProgress
        title="Checkout refactor"
        done={done}
        total={steps.length}
        currentStep={current?.label}
      />
      <PlanSteps
        steps={steps}
        onStepToggle={(id, checked) =>
          setSteps((currentSteps) =>
            currentSteps.map((step) =>
              step.id === id
                ? { ...step, state: checked ? "done" : "pending" }
                : step,
            ),
          )
        }
      />
    </div>
  )
}
