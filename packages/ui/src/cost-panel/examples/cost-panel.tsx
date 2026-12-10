import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { CostPanel } from "@kumi/ui/cost-panel"

function Stepper({ onMinus, onPlus }: { onMinus: () => void; onPlus: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label="Decrease calls" onClick={onMinus} className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50">
        <Minus size={14} weight="light" aria-hidden />
      </button>
      <button type="button" aria-label="Increase calls" onClick={onPlus} className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50">
        <Plus size={14} weight="light" aria-hidden />
      </button>
    </div>
  )
}

export function CostPanelExample() {
  const [calls, setCalls] = useState(1240)
  const costPerCall = 0.0042
  return (
    <div className="grid w-full max-w-md gap-4">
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
      <Stepper onMinus={() => setCalls((v) => Math.max(0, v - 120))} onPlus={() => setCalls((v) => Math.min(2400, v + 120))} />
    </div>
  )
}
