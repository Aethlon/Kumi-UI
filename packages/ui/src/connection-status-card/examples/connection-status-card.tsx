import * as React from "react"

import { ConnectionStatusCard } from "@kumi/ui/connection-status-card"
import type { Status } from "@kumi/ui/status-indicator"

/* Living preview: the primary connection cycles status and latency
   deterministically, pauses on hover/focus, hands over permanently on the
   first interaction (Reconnect included), and stays static under
   prefers-reduced-motion. */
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

const STAGES: { status: Status; latencyMs: number; detail: string }[] = [
  { status: "online", latencyMs: 182, detail: "V3 ENDPOINT" },
  { status: "running", latencyMs: 241, detail: "RETRYING REQUEST" },
  { status: "idle", latencyMs: 96, detail: "QUEUE DRAINED" },
  { status: "error", latencyMs: 0, detail: "ENDPOINT UNREACHABLE" },
]

export default function ConnectionStatusCardDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((prev) => (prev + 1) % STAGES.length))
  const current = STAGES[stage] ?? STAGES[0]

  return (
    <div {...loop.loopProps} className="grid gap-3">
      <ConnectionStatusCard
        name="DeepSeek API"
        status={current.status}
        latencyMs={current.latencyMs}
        detail={current.detail}
        onReconnect={() => setStage((prev) => (prev + 1) % STAGES.length)}
      />
      <ConnectionStatusCard name="MCP · filesystem" status="paused" latencyMs={0} detail="PAUSED BY OPERATOR" />
    </div>
  )
}
