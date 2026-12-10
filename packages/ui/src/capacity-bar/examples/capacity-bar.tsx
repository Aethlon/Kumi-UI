import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { CapacityBar } from "@kumi/ui/capacity-bar"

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

export function CapacityBarExample() {
  const [used, setUsed] = useState(420)
  return (
    <div className="grid w-full max-w-md gap-4">
      <CapacityBar
        label="Storage"
        capacity={1000}
        segments={[
          { label: "Used", value: used },
          { label: "Reserved", value: 180, tone: "violet" },
        ]}
      />
      <Stepper onMinus={() => setUsed((v) => Math.max(0, v - 50))} onPlus={() => setUsed((v) => Math.min(820, v + 50))} />
      <CapacityBar label="Seats" capacity={40} segments={[]} />
    </div>
  )
}

export default CapacityBarExample
