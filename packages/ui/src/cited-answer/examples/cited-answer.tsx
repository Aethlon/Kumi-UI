import * as React from "react"

import { CitedAnswer, type CitedSource } from "@kumi/ui/cited-answer"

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
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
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
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

interface Answer {
  text: string
  sources: CitedSource[]
}

const ANSWERS: Answer[] = [
  {
    text: "Relays send a heartbeat every 30 seconds, and two consecutive misses mark a relay offline[1]. The dashboard flags stale connections from the last-seen timestamp stored per relay[2], while retries use exponential backoff capped at five attempts[3].",
    sources: [
      {
        title: "Relay telemetry handbook",
        host: "docs.kumi.example",
        snippet:
          "Heartbeats arrive every 30 seconds; two misses mark a relay offline and raise a fleet alert for on-call.",
        url: "https://example.com/telemetry",
      },
      {
        title: "Fleet connection guide",
        host: "docs.kumi.example",
        snippet:
          "Last-seen timestamps are recorded per relay at ingest time, so the dashboard can flag stale connections without polling the fleet.",
        url: "https://example.com/fleet-connections",
      },
      {
        title: "Retry policy reference",
        host: "handbook.example.com",
        snippet:
          "Reconnect attempts back off exponentially — 1s, 2s, 4s, 8s, 16s — and stop after five attempts before surfacing an error to the operator.",
        url: "https://example.com/retry-policy",
      },
    ],
  },
  {
    text: "Deploys roll out to one canary region first[1]. A canary is promoted only when error rates stay flat for ten minutes[2], otherwise traffic shifts back automatically[3].",
    sources: [
      {
        title: "Canary rollout guide",
        host: "docs.kumi.example",
        snippet:
          "Route a small slice of traffic to the new build first so problems surface before the full fleet upgrades.",
        url: "https://example.com/canary",
      },
      {
        title: "Promotion checklist",
        host: "docs.kumi.example",
        snippet:
          "Hold promotion for ten minutes while error budgets, latency percentiles and saturation signals are compared against baseline.",
        url: "https://example.com/promotion",
      },
      {
        title: "Rollback runbook",
        host: "handbook.example.com",
        snippet:
          "On a regression the router shifts weight back to the previous build automatically and pages the release owner.",
        url: "https://example.com/rollback",
      },
    ],
  },
]

export default function CitedAnswerDemo() {
  const [index, setIndex] = React.useState(0)
  const loop = useLivingLoop(() => setIndex((value) => (value + 1) % ANSWERS.length))
  const answer = ANSWERS[index]

  return (
    <div {...loop.loopProps} className="w-full max-w-2xl">
      <CitedAnswer key={index} text={answer.text} sources={answer.sources} />
    </div>
  )
}
