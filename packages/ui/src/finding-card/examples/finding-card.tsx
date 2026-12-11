import * as React from "react"

import { FindingCard, type FindingSeverity } from "@kumi/ui/finding-card"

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

const SEVERITIES: FindingSeverity[] = ["info", "warning", "critical"]

const COPY: Record<FindingSeverity, { title: string; description: string }> = {
  info: {
    title: "Cache hit rate dipped slightly",
    description: "Hit rate fell to 91% during the morning peak; well within tolerance.",
  },
  warning: {
    title: "Checkout retries rose after deploy",
    description: "Retry volume climbed 18% in one gateway region after release 4.2.1.",
  },
  critical: {
    title: "Payment webhook deliveries failing",
    description: "Three consecutive deliveries returned 5xx; orders may be stuck unpaid.",
  },
}

export default function FindingCardDemo() {
  const [index, setIndex] = React.useState(1)
  const [acknowledged, setAcknowledged] = React.useState(false)
  const loop = useLivingLoop(() => {
    setIndex((value) => (value + 1) % SEVERITIES.length)
    setAcknowledged(false)
  })
  const severity = SEVERITIES[index] ?? "warning"

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <FindingCard
        title={COPY[severity].title}
        description={COPY[severity].description}
        severity={severity}
        time="08:42"
        source="RUN #A013F"
        evidenceHref="#evidence"
        acknowledged={acknowledged}
        onAcknowledge={() => setAcknowledged((v) => !v)}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase"
      >
        {severity} · {acknowledged ? "ack" : "open"}
      </p>
    </div>
  )
}
