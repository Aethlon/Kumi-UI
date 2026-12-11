import * as React from "react"

import { ExtractionReview } from "@kumi/ui/extraction-review"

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

const FIELDS = [
  { id: "e1", field: "Invoice ID", value: "INV-2026-0884", sourceExcerpt: "Billing Ref: INV-2026-0884 / Net 30", confidence: 0.99 },
  { id: "e2", field: "Due date", value: "2026-12-31", sourceExcerpt: "Payment due prior to year close Dec 31.", confidence: 0.94 },
  { id: "e3", field: "Tax rate", value: "8.25%", sourceExcerpt: "Subtotal includes municipal surcharge 8.25%.", confidence: 0.78 },
] as const

const ORDERS: readonly (readonly number[])[] = [
  [0, 1, 2],
  [1, 2, 0],
  [2, 0, 1],
]

export default function ExtractionReviewDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % ORDERS.length))
  const order = ORDERS[stage] ?? ORDERS[0]
  const fields = order.map((index) => FIELDS[index] ?? FIELDS[0]).map((field) => ({ ...field }))
  const activeField = fields[0] ?? FIELDS[0]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <ExtractionReview key={stage} fields={fields} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        REVIEWING {activeField.field.toUpperCase()}
      </p>
    </div>
  )
}
