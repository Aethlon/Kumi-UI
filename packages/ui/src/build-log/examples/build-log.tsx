import * as React from "react"

import { Button } from "@kumi/ui/button"
import { BuildLog, type BuildLogStep } from "@kumi/ui/build-log"

const INITIAL: BuildLogStep[] = [
  { id: "install", label: "Install dependencies", status: "done", durationMs: 2400, detail: "cached" },
  { id: "compile", label: "Compile TypeScript", status: "running" },
  { id: "test", label: "Run test suite", status: "pending", detail: "361 suites" },
  { id: "package", label: "Package bundle", status: "pending" },
  { id: "deploy", label: "Deploy preview", status: "skipped", detail: "main only" },
]

export default function BuildLogExample() {
  const [steps, setSteps] = React.useState(INITIAL)
  const [selected, setSelected] = React.useState<string | null>(null)

  function advance() {
    setSteps((prev) => {
      const runningIndex = prev.findIndex((step) => step.status === "running")
      const nextIndex = prev.findIndex((step, index) => index > runningIndex && step.status === "pending")
      return prev.map((step, index) => {
        if (index === runningIndex) return { ...step, status: "done" as const, durationMs: 820 }
        if (index === nextIndex) return { ...step, status: "running" as const }
        return step
      })
    })
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <BuildLog steps={steps} onStepClick={(step) => setSelected(step.label + " — " + step.status)} />
      <div className="flex flex-wrap gap-1.5">
        <Button type="button" size="sm" variant="secondary" onClick={advance} className="min-h-9 sm:min-h-7">
          Advance step
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => setSteps(INITIAL)} className="min-h-9 sm:min-h-7">
          Reset build
        </Button>
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Selected: {selected ?? "none"}
      </p>
    </div>
  )
}
