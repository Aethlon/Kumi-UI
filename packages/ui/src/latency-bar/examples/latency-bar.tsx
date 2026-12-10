import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { LatencyBar } from "@kumi/ui/latency-bar"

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

export function LatencyBarExample() {
  const [valueMs, setValueMs] = useState(180)
  return (
    <div className="grid w-full max-w-md gap-4">
      <LatencyBar valueMs={valueMs} budgetMs={250} />
      <Stepper onMinus={() => setValueMs((v) => Math.max(0, v - 25))} onPlus={() => setValueMs((v) => Math.min(400, v + 25))} />
      <LatencyBar label="p50 latency" valueMs={92} budgetMs={250} />
    </div>
  )
}

export default LatencyBarExample
