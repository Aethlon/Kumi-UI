import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { SizeMeter } from "@kumi/ui/size-meter"

export function SizeMeterExample() {
  const [size, setSize] = useState(184)
  return (
    <div className="grid w-full max-w-md gap-4">
      <SizeMeter size={size} budget={250} />
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Decrease size"
          onClick={() => setSize((value) => Math.max(0, value - 20))}
          className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <Minus size={14} weight="light" aria-hidden />
        </button>
        <button
          type="button"
          aria-label="Increase size"
          onClick={() => setSize((value) => Math.min(320, value + 20))}
          className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <Plus size={14} weight="light" aria-hidden />
        </button>
        <span className="text-xs font-normal text-muted-foreground">Simulate bundle growth</span>
      </div>
      <SizeMeter label="Initial JS" size={96} budget={120} unit="KB" />
    </div>
  )
}

export default SizeMeterExample
