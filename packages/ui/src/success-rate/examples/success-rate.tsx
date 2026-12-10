import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { SuccessRate } from "@kumi/ui/success-rate"

function Stepper({ onMinus, onPlus }: { onMinus: () => void; onPlus: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label="Record failed attempt" onClick={onMinus} className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
        <Minus size={14} weight="light" aria-hidden />
      </button>
      <button type="button" aria-label="Record successful attempt" onClick={onPlus} className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
        <Plus size={14} weight="light" aria-hidden />
      </button>
    </div>
  )
}

const INITIAL = [...Array.from({ length: 9 }, () => true), false]

export function SuccessRateExample() {
  const [outcomes, setOutcomes] = useState<boolean[]>(INITIAL)
  const value = outcomes.length > 0 ? Math.round((outcomes.filter(Boolean).length / outcomes.length) * 100) : 0
  return (
    <div className="grid w-full max-w-md gap-4">
      <SuccessRate value={value} outcomes={outcomes} />
      <Stepper
        onMinus={() => setOutcomes((current) => [...current.slice(-49), false])}
        onPlus={() => setOutcomes((current) => [...current.slice(-49), true])}
      />
      <SuccessRate label="Deploy success" value={100} successCount={12} totalCount={12} />
    </div>
  )
}

export default SuccessRateExample
