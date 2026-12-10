import * as React from "react"

import { AgentBoard, type AgentBoardTask } from "@kumi/ui/agent-board"

const SET_A: AgentBoardTask[] = [
  { id: "1", title: "Approve production deploy of RELAY-0420", agent: "Atlas", status: "needs", detail: "RELAY-0420 · 2 FILES" },
  { id: "2", title: "Confirm purge of 90-day telemetry", agent: "Scout", status: "needs", detail: "RETENTION · 1.2 GB" },
  { id: "3", title: "Index workspace search corpus", agent: "Relay", status: "running", detail: "1,284 CHUNKS · 62%" },
  { id: "4", title: "Flaky checkout test triage", agent: "Atlas", status: "running", detail: "RUN #4821 · STEP 3/5" },
  { id: "5", title: "Nightly eval sweep complete", agent: "Scout", status: "done", detail: "PASS 94% · 18 MIN" },
  { id: "6", title: "Token theme migration shipped", agent: "Relay", status: "done", detail: "SHIPPED · v2.4.0" },
]

const SET_B: AgentBoardTask[] = SET_A.map((task) => {
  if (task.id === "1") return { ...task, status: "running" as const, detail: "DEPLOY WINDOW OPEN" }
  if (task.id === "3") return { ...task, status: "done" as const, detail: "1,284 CHUNKS · 100%" }
  return task
})

const SETS = [SET_A, SET_B]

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

export default function AgentBoardDemo() {
  const [setIndex, setSetIndex] = React.useState(0)
  const loop = useLivingLoop(() => setSetIndex((current) => (current + 1) % SETS.length))

  return (
    <div {...loop}>
      <AgentBoard tasks={SETS[setIndex]} />
    </div>
  )
}
