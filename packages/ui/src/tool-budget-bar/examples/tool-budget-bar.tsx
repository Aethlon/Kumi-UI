import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { ToolBudgetBar } from "@kumi/ui/tool-budget-bar"

function Stepper({ onMinus, onPlus }: { onMinus: () => void; onPlus: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label="Decrease usage" onClick={onMinus} className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50">
        <Minus size={14} weight="light" aria-hidden />
      </button>
      <button type="button" aria-label="Increase usage" onClick={onPlus} className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50">
        <Plus size={14} weight="light" aria-hidden />
      </button>
    </div>
  )
}

export function ToolBudgetBarExample() {
  const [used, setUsed] = useState(6400)
  return (
    <div className="grid w-full max-w-md gap-4">
      <ToolBudgetBar used={used} limit={10000} unitLabel="tokens" />
      <Stepper onMinus={() => setUsed((v) => Math.max(0, v - 800))} onPlus={() => setUsed((v) => Math.min(12000, v + 800))} />
      <ToolBudgetBar label="Fetch budget" used={920} limit={1000} unitLabel="calls" />
    </div>
  )
}
