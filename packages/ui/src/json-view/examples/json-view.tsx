import * as React from "react"

import { JsonView } from "@kumi/ui/json-view"

const INVOICE = {
  id: "inv_1042",
  amount: 4200,
  currency: "usd",
  paid: true,
  customer: { id: "cus_77", email: "billing@acme.dev", region: "eu-west-1" },
  lines: [{ sku: "pro-monthly", qty: 2 }],
}

const FAILURE = {
  error: "upstream_timeout",
  status: 500,
  retryable: true,
  hint: "Safe to retry with the same idempotency key",
}

const PAYLOADS = [INVOICE, FAILURE] as const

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

export default function JsonViewDemo() {
  const [payload, setPayload] = React.useState(0)
  const payloadRef = React.useRef(0)

  const loop = useLivingLoop(() => {
    payloadRef.current = (payloadRef.current + 1) % PAYLOADS.length
    setPayload(payloadRef.current)
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <JsonView data={PAYLOADS[payload]} filename="payload.json" />
    </div>
  )
}
