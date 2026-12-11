import * as React from "react"
import { MinusIcon as Minus, PlusIcon as Plus } from "@kumi/icons"

import { ThresholdCard } from "@kumi/ui/threshold-card"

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

const STAGES = [700, 760, 820, 880]

function Stepper({ onMinus, onPlus }: { onMinus: () => void; onPlus: () => void }) {
  const stepperClass =
    "inline-flex size-11 min-h-11 min-w-11 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"
  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label="Decrease value" onClick={onMinus} className={stepperClass}>
        <Minus size={14} weight="light" aria-hidden />
      </button>
      <button type="button" aria-label="Increase value" onClick={onPlus} className={stepperClass}>
        <Plus size={14} weight="light" aria-hidden />
      </button>
    </div>
  )
}

export function ThresholdCardExample() {
  const [stage, setStage] = React.useState(0)
  const [manual, setManual] = React.useState<number | null>(null)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const displayed = manual ?? STAGES[stage] ?? 700

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-4">
      <ThresholdCard label="p95 latency limit" value={displayed} threshold={800} unit="ms" operator="above" />
      <Stepper
        onMinus={() => setManual(Math.max(0, displayed - 60))}
        onPlus={() => setManual(Math.min(1200, displayed + 60))}
      />
      <ThresholdCard label="cache hit floor" value={96} threshold={90} unit="%" operator="below" />
    </div>
  )
}

export default ThresholdCardExample
