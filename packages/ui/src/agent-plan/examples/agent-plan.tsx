import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentPlan } from "@kumi/ui/agent-plan"

const PRESETS = [
  [
    { id: "1", title: "Inspect git diff & semantic tokens", status: "done" as const, elapsed: "0.9s", tool: "git.diff" },
    { id: "2", title: "Run pricing regression tests", status: "failed" as const, elapsed: "2.4s", tool: "vitest.run", error: "EXIT 1 · Assertion mismatch on currency rounding" },
    { id: "3", title: "Generate updated type declarations", status: "pending" as const, tool: "tsc" },
    { id: "4", title: "Draft release verification note", status: "pending" as const, tool: "notes.write" },
  ],
  [
    { id: "1", title: "Inspect git diff & semantic tokens", status: "done" as const, elapsed: "0.9s", tool: "git.diff" },
    { id: "2", title: "Run pricing regression tests", status: "done" as const, elapsed: "3.1s", tool: "vitest.run" },
    { id: "3", title: "Generate updated type declarations", status: "running" as const, tool: "tsc" },
    { id: "4", title: "Draft release verification note", status: "pending" as const, tool: "notes.write" },
  ],
  [
    { id: "1", title: "Inspect git diff & semantic tokens", status: "done" as const, elapsed: "0.9s", tool: "git.diff" },
    { id: "2", title: "Run pricing regression tests", status: "done" as const, elapsed: "3.1s", tool: "vitest.run" },
    { id: "3", title: "Generate updated type declarations", status: "done" as const, elapsed: "1.7s", tool: "tsc" },
    { id: "4", title: "Draft release verification note", status: "running" as const, tool: "notes.write" },
  ],
]

/* Calm autoplay: rotates the plan through progressing presets every 2.6s,
   pausing on hover/focus and handing over permanently once the user edits.
   Reduced motion stays static. */
function useLivingDemo(tick: () => void, intervalMs = 2600) {
  const reduceMotion = useReducedMotion()
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  tickRef.current = tick

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver, intervalMs])

  return {
    "data-living": reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function AgentPlanDemo() {
  const [presetIndex, setPresetIndex] = React.useState(0)
  const living = useLivingDemo(() =>
    setPresetIndex((current) => (current + 1) % PRESETS.length),
  )

  return (
    <div {...living} className="w-full max-w-xl">
      <AgentPlan
        key={presetIndex}
        title="Release audit plan"
        subtitle="Click a title to edit or run live"
        steps={PRESETS[presetIndex]}
      />
    </div>
  )
}
