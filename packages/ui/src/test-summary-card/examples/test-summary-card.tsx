import { useState } from "react"
import { XCircle } from "@phosphor-icons/react"

import { TestSummaryCard } from "@kumi/ui/test-summary-card"

export function TestSummaryCardExample() {
  const [failed, setFailed] = useState(3)
  return (
    <div className="grid w-full max-w-md gap-4">
      <TestSummaryCard passed={1284 - failed} failed={failed} skipped={12} durationLabel="48s" />
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          aria-pressed={failed === 0}
          onClick={() => setFailed(0)}
          className="inline-flex h-8 items-center rounded-lg border border-border/35 bg-card px-2.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none aria-pressed:bg-accent"
        >
          All passing
        </button>
        <button
          type="button"
          aria-pressed={failed > 0}
          onClick={() => setFailed(3)}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-2.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none aria-pressed:bg-accent"
        >
          <XCircle size={14} weight="light" aria-hidden />
          3 failures
        </button>
      </div>
      <TestSummaryCard title="Empty run" passed={0} failed={0} />
    </div>
  )
}

export default TestSummaryCardExample
