import * as React from "react"

import { AgentActivityLog } from "@kumi/ui/agent-activity-log"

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

const EVENTS = [
  { time: "09:02:14", kind: "step" as const, actor: "Atlas", text: "Run started — playbook PB-09 compiled and assigned to the fleet." },
  { time: "09:02:31", kind: "tool" as const, actor: "Scout", text: "Vector search returned 128 chunks for the workspace corpus.", detail: 'vector_search({ q: "retry backoff", k: 128 })\n→ 128 chunks · 412 ms' },
  { time: "09:03:08", kind: "tool" as const, actor: "Relay", text: "fetch_telemetry completed for RELAY-0420 in 412 ms.", detail: "fetch_telemetry(RELAY-0420)\n→ span 08:41:33 · p95 1.8s · 0 errors" },
  { time: "09:04:02", kind: "handoff" as const, actor: "Atlas", text: "Handed the deploy brief to Relay with the approved window attached." },
  { time: "09:04:47", kind: "question" as const, actor: "Relay", text: "Production window opens at 10:00 — should the deploy proceed now or wait?" },
  { time: "09:05:20", kind: "step" as const, actor: "Relay", text: "Paused at the deploy gate and queued the question for the operator." },
]

export default function AgentActivityLogDemo() {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    const toggles = rootRef.current?.querySelectorAll<HTMLButtonElement>("button[aria-controls]") ?? []
    if (toggles.length === 0) return
    stepRef.current = (stepRef.current + 1) % toggles.length
    toggles[stepRef.current].click()
  })

  return (
    <div ref={rootRef} {...loop}>
      <AgentActivityLog events={EVENTS} />
    </div>
  )
}
