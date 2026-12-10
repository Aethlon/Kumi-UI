import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { BudgetBar } from "@kumi/ui/budget-bar"

function Stepper({ onMinus, onPlus }: { onMinus: () => void; onPlus: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label="Decrease value" onClick={onMinus} className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
        <Minus size={14} weight="light" aria-hidden />
      </button>
      <button type="button" aria-label="Increase value" onClick={onPlus} className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
        <Plus size={14} weight="light" aria-hidden />
      </button>
    </div>
  )
}

export function BudgetBarExample() {
  const [spent, setSpent] = useState(820)
  return (
    <div className="grid w-full max-w-md gap-4">
      <BudgetBar spent={spent} budget={1200} />
      <Stepper onMinus={() => setSpent((v) => Math.max(0, v - 60))} onPlus={() => setSpent((v) => Math.min(1500, v + 60))} />
      <BudgetBar label="Q3 campaign" spent={1350} budget={1200} />
    </div>
  )
}

export default BudgetBarExample
