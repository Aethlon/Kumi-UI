import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { CoverageBar } from "@kumi/ui/coverage-bar"

export function CoverageBarExample() {
  const [percent, setPercent] = useState(84)
  return (
    <div className="grid w-full max-w-md gap-4">
      <CoverageBar percent={percent} coveredLines={1240} totalLines={1476} />
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Decrease coverage"
          onClick={() => setPercent((value) => Math.max(0, value - 6))}
          className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <Minus size={14} weight="light" aria-hidden />
        </button>
        <button
          type="button"
          aria-label="Increase coverage"
          onClick={() => setPercent((value) => Math.min(100, value + 6))}
          className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <Plus size={14} weight="light" aria-hidden />
        </button>
        <span className="text-xs font-normal text-muted-foreground">Simulate added tests</span>
      </div>
      <CoverageBar label="Statement coverage" percent={52} />
    </div>
  )
}

export default CoverageBarExample
