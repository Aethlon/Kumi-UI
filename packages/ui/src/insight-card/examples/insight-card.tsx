import * as React from "react"

import { InsightCard } from "@kumi/ui/insight-card"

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

const PRESETS = [
  { label: "Low", confidence: 32 },
  { label: "Medium", confidence: 58 },
  { label: "High", confidence: 87 },
] as const

export default function InsightCardDemo() {
  const [index, setIndex] = React.useState(2)
  const [acknowledged, setAcknowledged] = React.useState(false)
  const loop = useLivingLoop(() => {
    setIndex((value) => (value + 1) % PRESETS.length)
    setAcknowledged(false)
  })
  const preset = PRESETS[index] ?? PRESETS[2]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <InsightCard
        title="Checkout retries rose after the deploy"
        description="Retry volume climbed 18% in the hour after release 4.2.1, concentrated on one payment gateway region."
        confidence={preset.confidence}
        time="08:42"
        source="RUN #A013F"
        acknowledged={acknowledged}
        onAcknowledge={() => setAcknowledged((v) => !v)}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase"
      >
        {acknowledged ? "Acknowledged" : "Pending"} · Conf {preset.confidence}%
      </p>
    </div>
  )
}
