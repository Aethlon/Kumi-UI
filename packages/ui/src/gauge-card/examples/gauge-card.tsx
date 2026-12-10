import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { GaugeCard } from "@kumi/ui/gauge-card"

const buttonClass =
  "inline-flex h-8 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-3 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"

export default function GaugeCardDemo() {
  const [value, setValue] = useState(144)

  return (
    <div className="flex flex-col items-start gap-4">
      <GaugeCard
        label="P95 latency"
        value={value}
        min={0}
        max={200}
        unit="ms"
        rows={[
          { label: "Budget", value: "200ms" },
          { label: "Region", value: "eu-west" },
        ]}
      />
      <div className="flex gap-2">
        <button
          type="button"
          aria-label="Decrease latency"
          onClick={() => setValue((v) => Math.max(0, v - 20))}
          className={buttonClass}
        >
          <Minus size={14} weight="light" aria-hidden /> 20
        </button>
        <button
          type="button"
          aria-label="Increase latency"
          onClick={() => setValue((v) => Math.min(200, v + 20))}
          className={buttonClass}
        >
          <Plus size={14} weight="light" aria-hidden /> 20
        </button>
      </div>
    </div>
  )
}
