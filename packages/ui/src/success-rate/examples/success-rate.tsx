import * as React from "react"
import { MinusIcon as Minus, PlusIcon as Plus } from "@kumi/icons"

import { SuccessRate } from "@kumi/ui/success-rate"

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

const stepperClass =
  "inline-flex size-11 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none sm:size-9"

function Stepper({ onMinus, onPlus }: { onMinus: () => void; onPlus: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label="Record failed attempt" onClick={onMinus} className={stepperClass}>
        <Minus size={14} weight="light" aria-hidden />
      </button>
      <button type="button" aria-label="Record successful attempt" onClick={onPlus} className={stepperClass}>
        <Plus size={14} weight="light" aria-hidden />
      </button>
    </div>
  )
}

const INITIAL = [...Array.from({ length: 9 }, () => true), false]
/* Deterministic autoplay outcomes, appended one per 2.6s tick. */
const AUTOPLAY_OUTCOMES = [true, true, false, true, true, true] as const

export function SuccessRateExample() {
  const [outcomes, setOutcomes] = React.useState<boolean[]>(INITIAL)
  const tickRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    const outcome = AUTOPLAY_OUTCOMES[tickRef.current % AUTOPLAY_OUTCOMES.length]
    tickRef.current += 1
    setOutcomes((current) => [...current.slice(-49), outcome])
  })
  const value = outcomes.length > 0 ? Math.round((outcomes.filter(Boolean).length / outcomes.length) * 100) : 0
  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-4">
      <SuccessRate value={value} outcomes={outcomes} />
      <Stepper
        onMinus={() => {
          loop.handOver()
          setOutcomes((current) => [...current.slice(-49), false])
        }}
        onPlus={() => {
          loop.handOver()
          setOutcomes((current) => [...current.slice(-49), true])
        }}
      />
      <SuccessRate label="Deploy success" value={100} successCount={12} totalCount={12} />
    </div>
  )
}

export default SuccessRateExample
