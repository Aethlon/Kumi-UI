import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { ThroughputBar } from "@kumi/ui/throughput-bar"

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

export function ThroughputBarExample() {
  const [value, setValue] = useState(1240)
  return (
    <div className="grid w-full max-w-md gap-4">
      <ThroughputBar label="Requests" value={value} max={2000} delta={8} />
      <Stepper onMinus={() => setValue((v) => Math.max(0, v - 120))} onPlus={() => setValue((v) => Math.min(2000, v + 120))} />
      <ThroughputBar label="Events" value={1750} max={2000} unit="events/s" delta={-3} />
    </div>
  )
}

export default ThroughputBarExample
