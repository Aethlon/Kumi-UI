import * as React from "react"

import { ConfidencePanel } from "@kumi/ui/confidence-panel"

import { Button } from "../../button/button"

/* Living preview: the distribution cycles deterministically between the
   uncalibrated and calibrated readings, the loop pauses on hover/focus,
   hands over permanently on the first interaction (the calibrate toggle
   included), and stays static under prefers-reduced-motion. */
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

const STAGES = [
  [
    { label: "Purchase", value: 46, count: 263 },
    { label: "Support", value: 34, count: 194 },
    { label: "Churn risk", value: 20, count: 114 },
  ],
  [
    { label: "Purchase", value: 72, count: 412 },
    { label: "Support", value: 18, count: 103 },
    { label: "Churn risk", value: 10, count: 57 },
  ],
  [
    { label: "Purchase", value: 58, count: 331 },
    { label: "Support", value: 27, count: 154 },
    { label: "Churn risk", value: 15, count: 86 },
  ],
] as const

export function ConfidencePanelExample() {
  const [stage, setStage] = React.useState(0)
  const calibrated = stage === 1
  const loop = useLivingLoop(() => setStage((prev) => (prev + 1) % STAGES.length))

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <ConfidencePanel title="Intent distribution" items={[...(STAGES[stage] ?? STAGES[0])]} />
      <div className="flex justify-end">
        <Button
          type="button"
          size="sm"
          variant="outline"
          aria-pressed={calibrated}
          onClick={() => setStage(calibrated ? 0 : 1)}
          className="max-sm:min-h-11"
        >
          {calibrated ? "Reset calibration" : "Calibrate model"}
        </Button>
      </div>
    </div>
  )
}

export default ConfidencePanelExample
