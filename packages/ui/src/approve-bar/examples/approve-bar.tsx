import * as React from "react"

import { ApproveBar, type Approver } from "@kumi/ui/approve-bar"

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
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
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
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const STAGES: Approver[][] = [
  [
    { name: "Priya Nair", status: "approved" },
    { name: "Sam Ortiz", status: "pending" },
    { name: "Leo Chen", status: "pending" },
  ],
  [
    { name: "Priya Nair", status: "approved" },
    { name: "Sam Ortiz", status: "approved" },
    { name: "Leo Chen", status: "pending" },
  ],
  [
    { name: "Priya Nair", status: "approved" },
    { name: "Sam Ortiz", status: "approved" },
    { name: "Leo Chen", status: "approved" },
  ],
]

export function ApproveBarExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-4">
      <ApproveBar approvers={STAGES[stage] ?? STAGES[0]} requiredApprovals={2} />
      <ApproveBar
        approvers={[
          { name: "Mina Park", status: "approved" },
          { name: "Tom Reid", status: "changes-requested" },
        ]}
        requiredApprovals={1}
      />
    </div>
  )
}

export default ApproveBarExample
