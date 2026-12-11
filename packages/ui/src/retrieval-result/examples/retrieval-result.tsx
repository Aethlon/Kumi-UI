import * as React from "react"

import { RetrievalResult } from "@kumi/ui/retrieval-result"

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

const RESULTS = [
  {
    rank: 1,
    score: 0.92,
    source: "HANDBOOK §4.2",
    text: "Heartbeats arrive every 30 seconds; two consecutive misses mark a relay offline and page the operator on call.",
  },
  {
    rank: 2,
    score: 0.55,
    source: "RUNBOOK §7.1",
    text: "On reconnect the relay replays its last known state before accepting new commands from the hub.",
  },
  {
    rank: 3,
    score: 0.31,
    source: "CHANGELOG 2.4",
    text: "Firmware updates roll out ring by ring, pausing automatically when a relay misses a heartbeat.",
  },
] as const

export default function RetrievalResultDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % RESULTS.length))
  const current = RESULTS[stage % RESULTS.length]

  return (
    <div {...loop.loopProps}>
      <RetrievalResult
        key={current.rank}
        rank={current.rank}
        score={current.score}
        source={current.source}
        text={current.text}
      />
    </div>
  )
}
