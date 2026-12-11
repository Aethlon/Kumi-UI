import * as React from "react"

import { AiAnswer } from "@kumi/ui/ai-answer"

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
      "data-autoplay": engaged
        ? "handed-over"
        : reduced
          ? "static"
          : paused
            ? "paused"
            : "on",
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

const TEXT =
  "Heartbeats arrive every 30 seconds, and two consecutive misses mark a relay offline. Last-seen timestamps are stored per relay so the dashboard can flag stale connections without polling the fleet."

const SOURCES = [
  {
    title: "Relay telemetry handbook",
    url: "https://example.com/telemetry",
    snippet: "Heartbeats arrive every 30 seconds; two misses mark a relay offline.",
  },
  {
    title: "Fleet connection guide",
    url: "https://example.com/fleet-connections",
    snippet: "Last-seen timestamps are recorded per relay at ingest time.",
  },
]

export default function AiAnswerDemo() {
  /* Under reduced motion the loop never runs, so start from the finished
     static state (sources shown, no streaming cursor). */
  const [streaming, setStreaming] = React.useState(
    () =>
      !(
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ),
  )
  const loop = useLivingLoop(() => setStreaming((value) => !value))

  return (
    <div {...loop.loopProps} className="w-full min-w-0 max-w-2xl">
      <AiAnswer
        text={TEXT}
        streaming={streaming}
        reasoningSteps={[
          { label: "Checked the relay telemetry handbook", duration: "0.9s" },
          { label: "Cross-checked the heartbeat interval", duration: "0.6s" },
          { label: "Summarized the offline threshold", duration: "1.1s" },
        ]}
        reasoningDuration="2.6s"
        sources={streaming ? undefined : SOURCES}
        onRegenerate={loop.handOver}
      />
    </div>
  )
}
