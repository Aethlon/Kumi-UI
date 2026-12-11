import { useEffect, useState } from "react"
import { MinusIcon as Minus, PlusIcon as Plus } from "@kumi/icons"

import { CostPanel } from "@kumi/ui/cost-panel"

const CALL_STEPS = [1240, 1480, 1720, 1960]

function Stepper({ onMinus, onPlus }: { onMinus: () => void; onPlus: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label="Decrease calls" onClick={onMinus} className="inline-flex size-11 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 sm:size-8 motion-reduce:transition-none">
        <Minus size={14} weight="light" aria-hidden />
      </button>
      <button type="button" aria-label="Increase calls" onClick={onPlus} className="inline-flex size-11 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 sm:size-8 motion-reduce:transition-none">
        <Plus size={14} weight="light" aria-hidden />
      </button>
    </div>
  )
}

export function CostPanelExample() {
  const [calls, setCalls] = useState(CALL_STEPS[0] as number)
  const [handoff, setHandoff] = useState(false)
  const [paused, setPaused] = useState(false)
  const costPerCall = 0.0042

  useEffect(() => {
    if (handoff || paused) return
    if (typeof window === "undefined" || !window.matchMedia) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => {
      setCalls((value) => {
        const index = CALL_STEPS.indexOf(value)
        return CALL_STEPS[(index + 1) % CALL_STEPS.length] as number
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [handoff, paused])

  function step(delta: number) {
    setHandoff(true)
    setCalls((value) => Math.min(2400, Math.max(0, value + delta)))
  }

  return (
    <div
      className="grid w-full max-w-md gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <CostPanel
        title="Run cost"
        periodLabel="Last 7 days"
        totalCost={calls * costPerCall}
        calls={calls}
        tokens={calls * 840}
        budget={8}
        deltaPercent={-12}
        footerNote="Priced at blended input/output rates."
      />
      <Stepper onMinus={() => step(-120)} onPlus={() => step(120)} />
    </div>
  )
}

export default CostPanelExample
