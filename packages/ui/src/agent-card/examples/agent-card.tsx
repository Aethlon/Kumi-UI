import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { AgentCard } from "@kumi/ui/agent-card"
import { Button } from "@kumi/ui/button"
import type { Status } from "@kumi/ui/status-indicator"
import { easeSmooth } from "@kumi/ui/motion"
import { useDemoValues } from "@kumi/ui/playground"

type AgentCardValues = { status: Status; progress: number }

const TASKS: Partial<Record<Status, string>> = {
  running: "Implementing the settings consolidation",
  complete: "Identified 14 affected files",
  paused: "Waiting on operator input",
  error: "Tool call failed — retry available",
  idle: "Queued for the next task",
  online: "Monitoring the relay grid",
  busy: "Running telemetry sweep",
  offline: "Agent unreachable",
}

const AGENTS = [
  { name: "Builder", role: "Implementation", meta: "TOOLS / 7 · CONTEXT / 41.2K" },
  { name: "Reviewer", role: "Validation", meta: "TOOLS / 3 · CONTEXT / 18.4K" },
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

/* The status/progress controls stay live; switching agents crossfades the
   card so the shared surface, status dot and progress tween read as one. */
export default function AgentCardDemo() {
  const v = useDemoValues<AgentCardValues>("agent-card")
  const [index, setIndex] = React.useState(0)
  const agent = AGENTS[index] ?? AGENTS[0]
  const loop = useLivingLoop(() => setIndex((current) => (current + 1) % AGENTS.length))

  return (
    <div {...loop} className="flex w-full max-w-sm flex-col items-stretch gap-3">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={agent.name}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ ...easeSmooth, duration: 0.25 }}
        >
          <AgentCard
            name={agent.name}
            role={agent.role}
            status={v.status}
            task={TASKS[v.status] ?? "Implementing the settings consolidation"}
            progress={v.progress}
            meta={agent.meta}
          />
        </motion.div>
      </AnimatePresence>
      <Button
        variant="secondary"
        size="sm"
        onClick={() => setIndex((current) => (current + 1) % AGENTS.length)}
      >
        Switch agent
      </Button>
    </div>
  )
}
