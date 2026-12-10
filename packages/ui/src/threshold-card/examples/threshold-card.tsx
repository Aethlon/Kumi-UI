import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { ThresholdCard } from "@kumi/ui/threshold-card"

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

export function ThresholdCardExample() {
  const [value, setValue] = useState(700)
  return (
    <div className="grid w-full max-w-md gap-4">
      <ThresholdCard label="p95 latency limit" value={value} threshold={800} unit="ms" operator="above" />
      <Stepper
        onMinus={() => setValue((v) => Math.max(0, v - 60))}
        onPlus={() => setValue((v) => Math.min(1200, v + 60))}
      />
      <ThresholdCard label="cache hit floor" value={96} threshold={90} unit="%" operator="below" />
    </div>
  )
}

export default ThresholdCardExample
