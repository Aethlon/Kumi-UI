import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { QuotaBar } from "@kumi/ui/quota-bar"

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

export function QuotaBarExample() {
  const [used, setUsed] = useState(720)
  return (
    <div className="grid w-full max-w-md gap-4">
      <QuotaBar label="Requests / min" used={used} quota={1000} resetLabel="Resets each minute" />
      <Stepper onMinus={() => setUsed((v) => Math.max(0, v - 60))} onPlus={() => setUsed((v) => Math.min(1000, v + 60))} />
      <QuotaBar label="Exports / day" used={18} quota={20} resetLabel="Resets 00:00 UTC" />
    </div>
  )
}

export default QuotaBarExample
