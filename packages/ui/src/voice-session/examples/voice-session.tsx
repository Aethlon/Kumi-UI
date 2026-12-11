import * as React from "react"

import {
  VoiceSession,
  type VoiceSessionTranscriptLine,
} from "@kumi/ui/voice-session"

const LINES: VoiceSessionTranscriptLine[] = [
  {
    speaker: "user",
    text: "Summarize the relay logs from this morning and flag anything that changed.",
    time: "00:12",
  },
  {
    speaker: "agent",
    text: "Heartbeat interval moved from 30s to 45s in relay-42. Everything else matches yesterday.",
    time: "00:19",
  },
  {
    speaker: "user",
    text: "Draft the reply, but keep it under three sentences.",
    time: "00:27",
  },
  {
    speaker: "agent",
    text: "Draft is ready in your inbox — one line on the interval change, nothing else touched.",
    time: "00:33",
  },
]

const LATENCIES = [
  { asr: 84, llm: 212, tts: 96 },
  { asr: 79, llm: 198, tts: 91 },
  { asr: 88, llm: 224, tts: 102 },
  { asr: 82, llm: 205, tts: 94 },
] as const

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
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function VoiceSessionDemo() {
  const [live, setLive] = React.useState(true)
  const [lineCount, setLineCount] = React.useState(2)
  const [latencyIndex, setLatencyIndex] = React.useState(0)
  const loop = useLivingLoop(() => {
    setLatencyIndex((current) => (current + 1) % LATENCIES.length)
    setLineCount((count) => (count >= LINES.length ? 2 : count + 1))
  })
  const latency = LATENCIES[latencyIndex % LATENCIES.length]

  return (
    <div {...loop.loopProps}>
      <VoiceSession
        active={live}
        onEnd={() => setLive(false)}
        latency={latency ? { ...latency } : undefined}
        transcript={LINES.slice(0, lineCount)}
      />
    </div>
  )
}
