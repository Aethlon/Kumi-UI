import { useState } from "react"
import { Lightning, Minus, Plus } from "@phosphor-icons/react"

import { BatteryMeter } from "@kumi/ui/battery-meter"

const buttonClass =
  "inline-flex h-8 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-3 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"

export default function BatteryMeterDemo() {
  const [value, setValue] = useState(72)
  const [charging, setCharging] = useState(false)

  return (
    <div className="flex flex-col items-start gap-4">
      <BatteryMeter value={value} label="Gateway battery" charging={charging} variant="boxed" />
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-label="Decrease charge"
          onClick={() => setValue((v) => Math.max(0, v - 10))}
          className={buttonClass}
        >
          <Minus size={14} weight="light" aria-hidden /> 10%
        </button>
        <button
          type="button"
          aria-label="Increase charge"
          onClick={() => setValue((v) => Math.min(100, v + 10))}
          className={buttonClass}
        >
          <Plus size={14} weight="light" aria-hidden /> 10%
        </button>
        <button
          type="button"
          aria-pressed={charging}
          onClick={() => setCharging((c) => !c)}
          className={buttonClass}
        >
          <Lightning size={14} weight="light" aria-hidden /> Charging
        </button>
      </div>
    </div>
  )
}
