import * as React from "react"

import { RerankList } from "@kumi/ui/rerank-list"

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

const CUTOFF_STAGES = [3, 2, 4] as const

export default function RerankListDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % CUTOFF_STAGES.length))
  const cutoff = CUTOFF_STAGES[stage % CUTOFF_STAGES.length]

  return (
    <div {...loop.loopProps}>
      <RerankList
        cutoff={cutoff}
        items={[
          {
            id: "chunk-relay-heartbeat",
            similarity: 0.91,
            relevance: 0.62,
            text: "Relays send a heartbeat every 30 seconds while they are reachable on the local network.",
          },
          {
            id: "chunk-relay-offline",
            similarity: 0.44,
            relevance: 0.96,
            text: "Two consecutive missed heartbeats mark a relay offline and page the operator on call.",
          },
          {
            id: "chunk-relay-reconnect",
            similarity: 0.78,
            relevance: 0.88,
            text: "On reconnect the relay replays its last known state before accepting new commands.",
          },
          {
            id: "chunk-relay-logs",
            similarity: 0.83,
            relevance: 0.41,
            text: "Relay logs are retained for seven days and rotated compaction keeps the newest entries.",
          },
          {
            id: "chunk-relay-alerts",
            similarity: 0.52,
            relevance: 0.74,
            text: "A relay that flaps three times in an hour opens an incident instead of a single alert.",
          },
          {
            id: "chunk-relay-firmware",
            similarity: 0.66,
            relevance: 0.58,
            text: "Firmware updates roll out ring by ring, pausing automatically when a relay misses a heartbeat.",
          },
        ]}
      />
    </div>
  )
}
