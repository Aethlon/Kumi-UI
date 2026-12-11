import * as React from "react"

import { WebhookCard } from "@kumi/ui/webhook-card"
import type { WebhookCardStatus } from "@kumi/ui/webhook-card"

const STAGES: Array<{ status: WebhookCardStatus; attempts: number }> = [
  { status: "failed", attempts: 2 },
  { status: "pending", attempts: 3 },
  { status: "retrying", attempts: 3 },
  { status: "delivered", attempts: 4 },
]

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
    handOver,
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

export default function WebhookCardDemo() {
  const [stage, setStage] = React.useState(0)
  const [redeliveries, setRedeliveries] = React.useState(0)
  const loop = useLivingLoop(() => setStage((current) => (current + 1) % STAGES.length))
  const current = STAGES[stage] ?? STAGES[0]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-2">
      <WebhookCard
        key={stage}
        event="invoice.paid"
        endpoint="https://hooks.kumi.dev/billing"
        status={current.status}
        attempts={current.attempts}
        maxAttempts={5}
        signature="whsec_9f2ka91…c4"
        receivedAt="08:42:07 UTC"
        payload={{ id: "inv_1042", amountCents: 12900, currency: "USD", customer: "cus_77" }}
        onRedeliver={() => {
          loop.handOver()
          setRedeliveries((n) => n + 1)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        REDELIVER CLICKS THIS SESSION: {redeliveries}
      </p>
    </div>
  )
}
