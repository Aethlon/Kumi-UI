import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { SignalMeter } from "@kumi/ui/signal-meter"

const buttonClass =
  "inline-flex h-8 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-3 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"

export default function SignalMeterDemo() {
  const [value, setValue] = useState(68)

  return (
    <div className="flex flex-col items-start gap-4">
      <SignalMeter value={value} label="Link signal" variant="boxed" />
      <div className="flex gap-2">
        <button
          type="button"
          aria-label="Decrease signal"
          onClick={() => setValue((v) => Math.max(0, v - 17))}
          className={buttonClass}
        >
          <Minus size={14} weight="light" aria-hidden /> 17%
        </button>
        <button
          type="button"
          aria-label="Increase signal"
          onClick={() => setValue((v) => Math.min(100, v + 17))}
          className={buttonClass}
        >
          <Plus size={14} weight="light" aria-hidden /> 17%
        </button>
      </div>
    </div>
  )
}
