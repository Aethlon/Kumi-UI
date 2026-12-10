import * as React from "react"

import { PlanView, type PlanViewStep } from "@kumi/ui/plan-view"

const INITIAL: PlanViewStep[] = [
  { id: "s1", label: "Explore repository", state: "done", detail: "0.8s" },
  { id: "s2", label: "Identify affected files", state: "done", detail: "1.1s" },
  { id: "s3", label: "Generate implementation plan", state: "running" },
  { id: "s4", label: "Implement changes", state: "pending" },
  { id: "s5", label: "Validate and review", state: "pending" },
]

export default function PlanViewDemo() {
  const [steps, setSteps] = React.useState(INITIAL)

  return (
    <PlanView
      title="Checkout refactor"
      planId="#P-1042"
      subtitle="Agent run · eu-west"
      meta="ETA 09:41 · 2 agents"
      steps={steps}
      onStepToggle={(id, done) =>
        setSteps((current) =>
          current.map((step) =>
            step.id === id
              ? { ...step, state: done ? "done" : "pending" }
              : step,
          ),
        )
      }
    />
  )
}
