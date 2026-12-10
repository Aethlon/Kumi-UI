import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { CounterCard } from "@kumi/ui/counter-card"

const BASELINE = 1000

export default function CounterCardDemo() {
  const [value, setValue] = useState(1284)
  const delta = ((value - BASELINE) / BASELINE) * 100

  return (
    <div className="flex flex-col items-start gap-4">
      <CounterCard
        label="Active runs"
        value={value}
        delta={Math.round(delta * 10) / 10}
        deltaLabel="vs. baseline"
        footer={
          <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            baseline 1000
          </span>
        }
      />
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setValue((v) => Math.max(0, v - 250))}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-3 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <Minus size={14} weight="light" aria-hidden />
          250
        </button>
        <button
          type="button"
          onClick={() => setValue((v) => v + 250)}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-3 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <Plus size={14} weight="light" aria-hidden />
          250
        </button>
      </div>
    </div>
  )
}
