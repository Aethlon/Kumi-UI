import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { SlaCard } from "@kumi/ui/sla-card"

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

export function SlaCardExample() {
  const [actual, setActual] = useState(99.92)
  return (
    <div className="grid w-full max-w-md gap-4">
      <SlaCard service="API platform" target={99.9} actual={actual} windowLabel="LAST 30 DAYS" breachMinutes={18} />
      <Stepper
        onMinus={() => setActual((v) => Math.max(99, Math.round((v - 0.05) * 100) / 100))}
        onPlus={() => setActual((v) => Math.min(100, Math.round((v + 0.05) * 100) / 100))}
      />
      <SlaCard service="Billing API" target={99.9} actual={99.97} windowLabel="LAST 30 DAYS" breachMinutes={4} />
    </div>
  )
}

export default SlaCardExample
