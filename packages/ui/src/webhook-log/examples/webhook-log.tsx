import * as React from "react"

import { WebhookLog } from "@kumi/ui/webhook-log"
import type { WebhookDelivery } from "@kumi/ui/webhook-log"

const DELIVERIES: WebhookDelivery[] = [
  {
    id: "DEL_9F31A",
    url: "https://api.kumi.dev/hooks/runs",
    method: "POST",
    status: 202,
    time: "08:41:32",
    event: "run.completed",
    headers: {
      "content-type": "application/json",
      "x-signature": "sha256=9f31a…",
    },
    body: JSON.stringify({ run_id: "RUN_013", status: "completed" }, null, 2),
  },
  {
    id: "DEL_9F2C0",
    url: "https://hooks.example.com/invoice-paid",
    method: "POST",
    status: 404,
    time: "08:39:07",
    event: "invoice.paid",
    headers: {
      "content-type": "application/json",
      "x-delivery-id": "DEL_9F2C0",
    },
    body: JSON.stringify({ invoice: "INV_2048", error: "endpoint not found" }, null, 2),
  },
  {
    id: "DEL_9F1B8",
    url: "https://hooks.example.com/runs",
    method: "POST",
    status: 500,
    time: "08:36:51",
    event: "run.failed",
    headers: {
      "content-type": "application/json",
      "x-delivery-id": "DEL_9F1B8",
    },
    body: JSON.stringify({ run_id: "RUN_011", error: "internal error" }, null, 2),
  },
  {
    id: "DEL_9F0D4",
    url: "https://api.kumi.dev/hooks/relay-heartbeat",
    method: "GET",
    status: 200,
    time: "08:34:12",
    event: "relay.heartbeat",
  },
]

/* How many deliveries are visible per stage; the loop streams rows in. */
const STAGE_COUNTS = [4, 2, 3, 4] as const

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

export default function WebhookLogDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((current) => (current + 1) % STAGE_COUNTS.length))
  const count = STAGE_COUNTS[stage] ?? DELIVERIES.length

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <WebhookLog onRetry={() => undefined} deliveries={DELIVERIES.slice(0, count)} />
    </div>
  )
}
