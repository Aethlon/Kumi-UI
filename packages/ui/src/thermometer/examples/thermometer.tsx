import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { Thermometer } from "@kumi/ui/thermometer"

const buttonClass =
  "inline-flex h-8 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-3 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"

export default function ThermometerDemo() {
  const [value, setValue] = useState(21.5)

  return (
    <div className="flex flex-col items-start gap-4">
      <Thermometer value={value} label="Ambient" variant="boxed" />
      <div className="flex gap-2">
        <button
          type="button"
          aria-label="Decrease temperature"
          onClick={() => setValue((v) => Math.max(-10, Math.round((v - 1) * 10) / 10))}
          className={buttonClass}
        >
          <Minus size={14} weight="light" aria-hidden /> 1°
        </button>
        <button
          type="button"
          aria-label="Increase temperature"
          onClick={() => setValue((v) => Math.min(50, Math.round((v + 1) * 10) / 10))}
          className={buttonClass}
        >
          <Plus size={14} weight="light" aria-hidden /> 1°
        </button>
      </div>
    </div>
  )
}
