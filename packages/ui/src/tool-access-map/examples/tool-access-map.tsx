import * as React from "react"

import { ToolAccessMap, type ToolAccessMapTool, type ToolAccessState } from "@kumi/ui/tool-access-map"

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

const TOOL_NAMES = ["Search", "File read", "Terminal", "Web fetch", "Deploy", "Memory"] as const
const LAST_CALLS: Record<string, string> = {
  Search: "search · 12s ago",
  "File read": "read_file · src/index.css",
  Terminal: "run · bun run typecheck",
  "Web fetch": "fetch · 2d ago",
  Deploy: "deploy · main @ 09:41",
  Memory: "",
}
const STATE_PHASES: ToolAccessState[][] = [
  ["active", "used", "used", "idle", "failed", "idle"],
  ["used", "active", "used", "idle", "failed", "idle"],
  ["used", "used", "active", "idle", "failed", "idle"],
]

export default function ToolAccessMapDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STATE_PHASES.length))
  const states = STATE_PHASES[stage] ?? STATE_PHASES[0]
  const tools: ToolAccessMapTool[] = TOOL_NAMES.map((name, index) => ({
    name,
    state: states[index] ?? "idle",
    lastCall: LAST_CALLS[name] || undefined,
  }))

  return (
    <div {...loop.loopProps} className="w-full">
      <ToolAccessMap agent={{ name: "Atlas", role: "Research agent" }} tools={tools} />
    </div>
  )
}
