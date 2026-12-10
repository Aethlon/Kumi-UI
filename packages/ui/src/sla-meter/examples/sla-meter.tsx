import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { SlaMeter } from "@kumi/ui/sla-meter"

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

export function SlaMeterExample() {
  const [value, setValue] = useState(99.95)
  return (
    <div className="grid w-full max-w-md gap-4">
      <SlaMeter value={value} windowLabel="LAST 30 DAYS" breachMinutes={12} />
      <Stepper onMinus={() => setValue((v) => Math.max(99, Math.round((v - 0.03) * 100) / 100))} onPlus={() => setValue((v) => Math.min(100, Math.round((v + 0.03) * 100) / 100))} />
      <SlaMeter label="API availability" value={99.82} breachMinutes={78} />
    </div>
  )
}

export default SlaMeterExample
