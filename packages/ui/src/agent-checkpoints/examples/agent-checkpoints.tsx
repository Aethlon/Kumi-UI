import * as React from "react"

import { AgentCheckpoints, type AgentCheckpoint } from "@kumi/ui/agent-checkpoints"

const CHECKPOINTS: AgentCheckpoint[] = [
  { id: "cp1", label: "Plan approved", time: "00:01:12", note: "Scope locked to settings consolidation" },
  { id: "cp2", label: "Files mapped", time: "00:03:40", note: "14 files touched across 3 packages" },
  { id: "cp3", label: "First patch applied", time: "00:06:05", note: "Tests passing except theme snapshots" },
  { id: "cp4", label: "Review requested", time: "00:09:31", note: "Branched for a UI pass on the new cards" },
]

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

export default function AgentCheckpointsDemo() {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    const rows = rootRef.current?.querySelectorAll<HTMLButtonElement>("ol button") ?? []
    if (rows.length === 0) return
    stepRef.current = (stepRef.current + 1) % rows.length
    rows[stepRef.current].click()
  })

  return (
    <div ref={rootRef} {...loop}>
      <AgentCheckpoints checkpoints={CHECKPOINTS} />
    </div>
  )
}
