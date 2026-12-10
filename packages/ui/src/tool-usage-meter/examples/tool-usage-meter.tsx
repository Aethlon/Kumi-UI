import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { ToolUsageMeter } from "@kumi/ui/tool-usage-meter"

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

export function ToolUsageMeterExample() {
  const [used, setUsed] = useState(18)
  return (
    <div className="grid w-full max-w-md gap-4">
      <ToolUsageMeter used={used} limit={25} />
      <Stepper onMinus={() => setUsed((v) => Math.max(0, v - 1))} onPlus={() => setUsed((v) => Math.min(30, v + 1))} />
      <ToolUsageMeter label="Search calls" used={27} limit={25} />
    </div>
  )
}
