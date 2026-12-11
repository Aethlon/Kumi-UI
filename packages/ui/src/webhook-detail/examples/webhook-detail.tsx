import * as React from "react"

import { WebhookDetail } from "@kumi/ui/webhook-detail"
import { Button } from "@kumi/ui/button"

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

export default function WebhookDetailDemo() {
  const [failed, setFailed] = React.useState(false)
  const loop = useLivingLoop(() => setFailed((current) => !current))

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col items-start gap-3">
      <WebhookDetail
        deliveryId="wh_9f31ka"
        event="invoice.paid"
        endpoint="https://hooks.kumi.dev/invoices"
        status={failed ? 500 : 200}
        deliveredAt="08:42:11"
        payload={{ id: "inv_1042", amount: 4200, currency: "usd", paid: true }}
        headers={{
          "content-type": "application/json",
          "webhook-id": "wh_9f31ka",
          "webhook-signature": "v1,9f2...",
        }}
        attempts={
          failed
            ? [
                { at: "08:41:52", status: 500, durationMs: 812, message: "upstream timeout" },
                { at: "08:42:11", status: 503, durationMs: 204, message: "service unavailable" },
              ]
            : [{ at: "08:42:11", status: 200, durationMs: 143 }]
        }
        onRetry={() => {
          loop.handOver()
          setFailed(false)
        }}
      />
      <div className="flex flex-wrap gap-2" role="group" aria-label="Delivery outcome">
        <Button
          variant={failed ? "ghost" : "default"}
          size="sm"
          aria-pressed={!failed}
          className="min-h-11 transition-[transform,background-color,color] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] sm:min-h-9"
          onClick={() => {
            loop.handOver()
            setFailed(false)
          }}
        >
          Delivered
        </Button>
        <Button
          variant={failed ? "default" : "ghost"}
          size="sm"
          aria-pressed={failed}
          className="min-h-11 transition-[transform,background-color,color] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] sm:min-h-9"
          onClick={() => {
            loop.handOver()
            setFailed(true)
          }}
        >
          Failed
        </Button>
      </div>
    </div>
  )
}
