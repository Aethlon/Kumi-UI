import * as React from "react"

import { SmartCard, type SmartCardState } from "@kumi/ui/smart-card"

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

const STATES: SmartCardState[] = ["suggested", "applied", "suggested", "dismissed"]

export default function SmartCardDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STATES.length))

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <SmartCard
        title="Ship the retry backoff patch"
        insight="Cap jittered retries at three attempts and spread them over the existing backoff window. This removes the retry storm without a rollback."
        confidence={0.87}
        meta="Insight / RELAY-0420 · 2m ago"
        state={STATES[stage]}
        onApply={() => {
          loop.handOver()
          setStage(1)
        }}
        onDismiss={() => {
          loop.handOver()
          setStage(3)
        }}
        onUndo={() => {
          loop.handOver()
          setStage(0)
        }}
      />
      <SmartCard
        title="Defer the config push"
        insight="Checkout traffic is still climbing. Waiting for the hourly peak to pass keeps the blast radius small if the new TTL misbehaves."
        confidence={0.54}
        meta="Insight / RELAY-0421 · 9m ago"
        variant="quiet"
      />
    </div>
  )
}
