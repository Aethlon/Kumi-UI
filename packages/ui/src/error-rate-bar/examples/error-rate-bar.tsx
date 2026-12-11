import * as React from "react"
import { MinusIcon as Minus, PlusIcon as Plus } from "@kumi/icons"

import { ErrorRateBar } from "@kumi/ui/error-rate-bar"

const RATES = [0.42, 0.85, 1.24, 0.62] as const

function Stepper({ onMinus, onPlus }: { onMinus: () => void; onPlus: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        aria-label="Decrease value"
        onClick={onMinus}
        className="inline-flex size-11 min-h-11 min-w-11 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-[color,background-color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none"
      >
        <Minus size={14} weight="light" aria-hidden />
      </button>
      <button
        type="button"
        aria-label="Increase value"
        onClick={onPlus}
        className="inline-flex size-11 min-h-11 min-w-11 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-[color,background-color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none"
      >
        <Plus size={14} weight="light" aria-hidden />
      </button>
    </div>
  )
}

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

export function ErrorRateBarExample() {
  const [rate, setRate] = React.useState<number>(RATES[0] ?? 0.4)
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % RATES.length
    setRate(RATES[indexRef.current] ?? 0.4)
  })

  return (
    <div {...loop.loopProps} className="grid w-full min-w-0 max-w-md gap-4">
      <ErrorRateBar rate={rate} errors={21} total={5000} />
      <Stepper
        onMinus={() => {
          loop.handOver()
          setRate((v) => Math.max(0, Math.round((v - 0.15) * 100) / 100))
        }}
        onPlus={() => {
          loop.handOver()
          setRate((v) => Math.min(2, Math.round((v + 0.15) * 100) / 100))
        }}
      />
      <ErrorRateBar label="Checkout errors" rate={1.24} errors={62} total={5000} />
    </div>
  )
}

export default ErrorRateBarExample
