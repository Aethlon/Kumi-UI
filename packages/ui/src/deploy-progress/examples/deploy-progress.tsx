import * as React from "react"

import { DeployProgress } from "@kumi/ui/deploy-progress"
import type { DeployStep } from "@kumi/ui/deploy-progress"

const LOOP_MS = 2600

const INITIAL_STEPS: DeployStep[] = [
  { id: "build", label: "Build", status: "complete", duration: "2m 14s", detail: "Image built and cached" },
  { id: "test", label: "Test", status: "complete", duration: "4m 02s", detail: "312 passed, 0 failed" },
  { id: "push", label: "Push image", status: "running", duration: "—", detail: "Uploading layers to registry" },
  { id: "verify", label: "Verify health", status: "pending", detail: "Health checks on new release" },
  { id: "announce", label: "Announce", status: "pending", detail: "Post release notes to #releases" },
]

function advance(steps: DeployStep[]): DeployStep[] {
  const runningIndex = steps.findIndex((step) => step.status === "running")
  if (runningIndex < 0) return steps
  return steps.map((step, index) => {
    if (index === runningIndex) return { ...step, status: "complete" as const, duration: "1m 48s" }
    if (index === runningIndex + 1) return { ...step, status: "running" as const, duration: "—" }
    return step
  })
}

function useReducedMotion() {
  const [reduced, setReduced] = React.useState<boolean>(() =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  )
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    mq.addEventListener?.("change", onChange)
    return () => mq.removeEventListener?.("change", onChange)
  }, [])
  return reduced
}

function DeployProgressExample() {
  const [steps, setSteps] = React.useState<DeployStep[]>(INITIAL_STEPS)
  const [selected, setSelected] = React.useState("none")
  const [auto, setAuto] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  const reduced = useReducedMotion()
  const done = steps.filter((step) => step.status === "complete").length

  React.useEffect(() => {
    if (!auto || paused || reduced) return
    const id = window.setInterval(() => {
      setSteps((prev) => (prev.every((step) => step.status === "complete") ? INITIAL_STEPS : advance(prev)))
    }, LOOP_MS)
    return () => window.clearInterval(id)
  }, [auto, paused, reduced])

  return (
    <div
      className="flex w-full max-w-md flex-col gap-3"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onClickCapture={() => setAuto(false)}
    >
      <DeployProgress
        steps={steps}
        onAdvance={() => setSteps((prev) => advance(prev))}
        onSelectStep={(step) => setSelected(step.id)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {done}/{steps.length} DONE · SELECTED / {selected.toUpperCase()}
      </p>
    </div>
  )
}

export { DeployProgressExample }
export default DeployProgressExample
