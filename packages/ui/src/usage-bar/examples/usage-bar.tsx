import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { UsageBar } from "@kumi/ui/usage-bar"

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

export function UsageBarExample() {
  const [value, setValue] = useState(640)
  return (
    <div className="grid w-full max-w-md gap-4">
      <UsageBar label="API requests" value={value} max={1000} unit="requests" />
      <Stepper onMinus={() => setValue((v) => Math.max(0, v - 80))} onPlus={() => setValue((v) => Math.min(1000, v + 80))} />
      <UsageBar label="Seats" value={24} max={25} unit="seats" caption="One seat left this period." />
    </div>
  )
}

export default UsageBarExample
