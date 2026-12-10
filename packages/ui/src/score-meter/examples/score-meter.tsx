import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { ScoreMeter } from "@kumi/ui/score-meter"

const buttonClass =
  "inline-flex h-8 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-3 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"

export default function ScoreMeterDemo() {
  const [value, setValue] = useState(72)

  return (
    <div className="flex flex-col items-start gap-4">
      <ScoreMeter value={value} label="Health score" variant="boxed" />
      <div className="flex gap-2">
        <button
          type="button"
          aria-label="Decrease score"
          onClick={() => setValue((v) => Math.max(0, v - 5))}
          className={buttonClass}
        >
          <Minus size={14} weight="light" aria-hidden /> 5
        </button>
        <button
          type="button"
          aria-label="Increase score"
          onClick={() => setValue((v) => Math.min(100, v + 5))}
          className={buttonClass}
        >
          <Plus size={14} weight="light" aria-hidden /> 5
        </button>
      </div>
    </div>
  )
}
