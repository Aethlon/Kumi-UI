import * as React from "react"

import { ToolCallsNetwork } from "@kumi/ui/tool-calls-network"
import type { NetworkCallEntry } from "@kumi/ui/tool-calls-network"

const CALLS: NetworkCallEntry[] = [
  { id: "n1", name: "plan.model", kind: "llm", startMs: 0, durationMs: 420, status: "200", tokens: 1240, request: '{ "model": "kumi-4.5", "messages": 6 }', response: '{ "steps": 4 }' },
  { id: "n2", name: "repo.search", kind: "tool", startMs: 430, durationMs: 190, status: "200", request: '{ "query": "retry cap" }', response: '{ "hits": 4 }' },
  { id: "n3", name: "shell.run vitest", kind: "tool", startMs: 630, durationMs: 540, status: "exit 1", retries: 1, request: '{ "cmd": "npm test -- retry" }', response: '{ "exitCode": 1, "failed": "currency rounding" }' },
  { id: "n4", name: "browser.open staging", kind: "tool", startMs: 1180, durationMs: 280, status: "401", retries: 0, request: '{ "url": "staging.aethlon.xyz/billing" }', response: '{ "error": "session expired" }' },
  { id: "n5", name: "synth.model", kind: "llm", startMs: 1470, durationMs: 490, status: "200", tokens: 1860, request: '{ "tokens": 1860 }', response: '{ "patchReady": true }' },
]

/* How many calls have streamed in per stage; the loop replays the waterfall. */
const STAGE_COUNTS = [5, 2, 3, 4, 5] as const

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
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
    if (paused || handedOver || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduced, intervalMs])

  const handOver = () => setHandedOver(true)

  return {
    loopProps: {
      "data-autoplay": handedOver ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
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

export default function ToolCallsNetworkDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((current) => (current + 1) % STAGE_COUNTS.length))
  const count = STAGE_COUNTS[stage] ?? CALLS.length

  return (
    <div {...loop.loopProps} className="w-full max-w-2xl">
      <ToolCallsNetwork
        title="Calls waterfall"
        subtitle="Run #A013F network trace"
        calls={CALLS.slice(0, count)}
      />
    </div>
  )
}
