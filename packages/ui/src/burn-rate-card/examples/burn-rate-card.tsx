import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { BurnRateCard } from "@kumi/ui/burn-rate-card"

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

export function BurnRateCardExample() {
  const [fast, setFast] = useState(1.2)
  return (
    <div className="grid w-full max-w-md gap-4">
      <BurnRateCard service="API platform" fastRate={fast} slowRate={0.8} />
      <Stepper
        onMinus={() => setFast((v) => Math.max(0, Math.round((v - 0.6) * 10) / 10))}
        onPlus={() => setFast((v) => Math.min(4, Math.round((v + 0.6) * 10) / 10))}
      />
      <BurnRateCard service="Billing API" fastRate={0.9} slowRate={1.4} />
    </div>
  )
}

export default BurnRateCardExample
