import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { ErrorBudgetCard } from "@kumi/ui/error-budget-card"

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

export function ErrorBudgetCardExample() {
  const [remaining, setRemaining] = useState(62)
  return (
    <div className="grid w-full max-w-md gap-4">
      <ErrorBudgetCard label="Checkout error budget" remainingPercent={remaining} totalMinutes={432} windowLabel="30D WINDOW" resetLabel="RESETS IN 6D" />
      <Stepper
        onMinus={() => setRemaining((v) => Math.max(0, v - 10))}
        onPlus={() => setRemaining((v) => Math.min(100, v + 10))}
      />
      <ErrorBudgetCard label="Search error budget" remainingPercent={18} totalMinutes={216} windowLabel="30D WINDOW" resetLabel="RESETS IN 11D" />
    </div>
  )
}

export default ErrorBudgetCardExample
