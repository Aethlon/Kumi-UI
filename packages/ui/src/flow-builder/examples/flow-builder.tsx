import * as React from "react"

import { FlowBuilder, type FlowStep } from "@kumi/ui/flow-builder"

const BASE_STEPS: readonly FlowStep[] = [
  { id: "trigger-form", label: "When a signup form is submitted", kind: "trigger" },
  { id: "action-crm", label: "Create contact in CRM", kind: "action" },
  { id: "condition-domain", label: "Work email domain", kind: "condition" },
  { id: "action-welcome", label: "Send the welcome sequence", kind: "action" },
]

const SNAPSHOTS: readonly (readonly FlowStep[])[] = [
  BASE_STEPS,
  [...BASE_STEPS, { id: "action-notify", label: "Notify the team channel", kind: "action" }],
  [
    ...BASE_STEPS,
    { id: "condition-region", label: "Region is Europe", kind: "condition" },
    { id: "action-notify", label: "Notify the team channel", kind: "action" },
  ],
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function FlowBuilderDemo() {
  const indexRef = React.useRef(0)
  const [steps, setSteps] = React.useState<readonly FlowStep[]>(BASE_STEPS)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % SNAPSHOTS.length
    setSteps(SNAPSHOTS[indexRef.current])
  })

  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <FlowBuilder
        title="New lead automation"
        steps={[...steps]}
        onAdd={(index, step) => {
          loop.handOver()
          setSteps((current) => {
            const next = [...current]
            next.splice(Math.min(index, next.length), 0, step)
            return next
          })
        }}
        onRemove={(id) => {
          loop.handOver()
          setSteps((current) => current.filter((candidate) => candidate.id !== id))
        }}
        onTestRun={() => loop.handOver()}
      />
    </div>
  )
}
