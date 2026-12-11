import * as React from "react"

import { MergeRequestCard, type MergeRequestStatus } from "@kumi/ui/merge-request-card"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

const STATUSES: MergeRequestStatus[] = ["draft", "merged", "open"]

export function MergeRequestCardExample() {
  const [status, setStatus] = React.useState<MergeRequestStatus>("open")
  const stepRef = React.useRef(-1)
  const loop = useLivingLoop(() => {
    stepRef.current = (stepRef.current + 1) % STATUSES.length
    setStatus(STATUSES[stepRef.current] ?? "open")
  })

  return (
    <div {...loop} className="grid w-full max-w-md gap-4">
      <MergeRequestCard
        title="Add bundle budget checks to CI"
        number={482}
        authorName="Mina Park"
        sourceBranch="feat/bundle-budget"
        targetBranch="main"
        status={status}
        checksPassed={status === "merged" ? 6 : 5}
        checksTotal={6}
        approvalsLabel="2 approvals"
        updatedLabel="2h ago"
      />
      <MergeRequestCard
        title="Bump icons peer range"
        authorName="Leo Chen"
        sourceBranch="chore/icons"
        targetBranch="main"
        status="closed"
      />
    </div>
  )
}

export default MergeRequestCardExample
