import * as React from "react"

import { InlineSelect } from "@kumi/ui/inline-select"

const STAGES = [
  { priority: "normal", status: "in-progress" },
  { priority: "high", status: "review" },
  { priority: "low", status: "done" },
  { priority: "normal", status: "queued" },
]

/* Living preview: a calm autoplay of the primary state change (the
   priority and status values cycle). It pauses on hover/focus,
   hands over permanently on the first interaction, and stays static
   under prefers-reduced-motion. */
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
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

function InlineSelectExample() {
  const [stage, setStage] = React.useState(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setStage(STAGES[stageRef.current])
  })
  return (
    <div {...loop} className="flex w-full max-w-sm flex-col gap-4">
      <InlineSelect
        label="Priority"
        value={stage.priority}
        options={[
          { value: "low", label: "Low" },
          { value: "normal", label: "Normal" },
          { value: "high", label: "High" },
        ]}
        onSave={(priority) => setStage((current) => ({ ...current, priority }))}
      />
      <InlineSelect
        label="Status"
        value={stage.status}
        options={["queued", "in-progress", "review", "done"]}
        onSave={(status) => setStage((current) => ({ ...current, status }))}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"priority=" + (stage.priority || "-") + " · status=" + (stage.status || "-")}
      </p>
    </div>
  )
}

export { InlineSelectExample }
export default InlineSelectExample
