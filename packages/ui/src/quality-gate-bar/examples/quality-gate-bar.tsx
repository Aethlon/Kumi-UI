import * as React from "react"

import { QualityGateBar, type QualityGate } from "@kumi/ui/quality-gate-bar"

/* Deterministic stage cycle: gates pass one by one, then the cycle restarts
   with the failing accessibility scan. */
const STAGES: QualityGate[][] = [
  [
    { id: "unit", label: "Unit tests", status: "pass", detail: "1,204 passed" },
    { id: "types", label: "Typecheck", status: "pass" },
    { id: "a11y", label: "Accessibility scan", status: "fail", detail: "2 issues" },
    { id: "e2e", label: "End-to-end", status: "pending" },
  ],
  [
    { id: "unit", label: "Unit tests", status: "pass", detail: "1,204 passed" },
    { id: "types", label: "Typecheck", status: "pass" },
    { id: "a11y", label: "Accessibility scan", status: "pass", detail: "0 issues" },
    { id: "e2e", label: "End-to-end", status: "pending" },
  ],
  [
    { id: "unit", label: "Unit tests", status: "pass", detail: "1,204 passed" },
    { id: "types", label: "Typecheck", status: "pass" },
    { id: "a11y", label: "Accessibility scan", status: "pass", detail: "0 issues" },
    { id: "e2e", label: "End-to-end", status: "pass", detail: "412 passed" },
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

export function QualityGateBarExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => {
    setStage((value) => (value + 1) % STAGES.length)
  })

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-4">
      <QualityGateBar gates={STAGES[stage % STAGES.length]} />
      <QualityGateBar
        label="Release gates"
        gates={[
          { id: "build", label: "Build", status: "pass" },
          { id: "lint", label: "Lint", status: "pass" },
        ]}
      />
    </div>
  )
}

export default QualityGateBarExample
