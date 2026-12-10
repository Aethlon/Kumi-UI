import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { ProgressRing } from "@kumi/ui/progress-ring"

const buttonClass =
  "inline-flex h-8 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-3 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"

export default function ProgressRingDemo() {
  const [value, setValue] = useState(72)

  return (
    <div className="flex flex-col items-center gap-4">
      <ProgressRing value={value} label="Uptime" tone="emerald" />
      <div className="flex gap-2">
        <button
          type="button"
          aria-label="Decrease progress"
          onClick={() => setValue((v) => Math.max(0, v - 10))}
          className={buttonClass}
        >
          <Minus size={14} weight="light" aria-hidden /> 10
        </button>
        <button
          type="button"
          aria-label="Increase progress"
          onClick={() => setValue((v) => Math.min(100, v + 10))}
          className={buttonClass}
        >
          <Plus size={14} weight="light" aria-hidden /> 10
        </button>
      </div>
    </div>
  )
}
