import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { SloCard } from "@kumi/ui/slo-card"

function Stepper({ onMinus, onPlus }: { onMinus: () => void; onPlus: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label="Decrease value" onClick={onMinus} className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none">
        <Minus size={14} weight="light" aria-hidden />
      </button>
      <button type="button" aria-label="Increase value" onClick={onPlus} className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none">
        <Plus size={14} weight="light" aria-hidden />
      </button>
    </div>
  )
}

export function SloCardExample() {
  const [actual, setActual] = useState(99.97)
  return (
    <div className="grid w-full max-w-md gap-4">
      <SloCard
        name="Checkout success rate"
        sliLabel="SUCCESSFUL REQUESTS / TOTAL"
        target={99.95}
        actual={actual}
        windowLabel="ROLLING 30D"
        errorBudgetRemaining={38}
      />
      <Stepper
        onMinus={() => setActual((v) => Math.max(99, Math.round((v - 0.08) * 100) / 100))}
        onPlus={() => setActual((v) => Math.min(100, Math.round((v + 0.08) * 100) / 100))}
      />
      <SloCard name="Search relevance freshness" target={99.5} actual={99.71} windowLabel="ROLLING 7D" />
    </div>
  )
}

export default SloCardExample
