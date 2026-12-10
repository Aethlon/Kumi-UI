import { useState } from "react"

import { MergeControls, type MergeStrategy } from "@kumi/ui/merge-controls"

export function MergeControlsExample() {
  const [canMerge, setCanMerge] = useState(true)
  const [lastMerge, setLastMerge] = useState("No merge requested yet")
  const onMerge = (strategy: MergeStrategy) => setLastMerge(`Merge requested: ${strategy}`)
  return (
    <div className="grid w-full max-w-md gap-4">
      <MergeControls
        canMerge={canMerge}
        blockedReason="1 check is still running"
        checksLabel={canMerge ? "6/6 CHECKS PASSING" : "5/6 CHECKS PASSING"}
        onMerge={onMerge}
      />
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          aria-pressed={canMerge}
          onClick={() => setCanMerge(true)}
          className="inline-flex h-8 items-center rounded-lg border border-border/35 bg-card px-2.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none aria-pressed:bg-accent"
        >
          Checks passing
        </button>
        <button
          type="button"
          aria-pressed={!canMerge}
          onClick={() => setCanMerge(false)}
          className="inline-flex h-8 items-center rounded-lg border border-border/35 bg-card px-2.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none aria-pressed:bg-accent"
        >
          Check running
        </button>
      </div>
      <p className="font-dotmatrix text-xs tabular-nums text-muted-foreground" role="status">
        LAST MERGE: {lastMerge.toUpperCase()}
      </p>
    </div>
  )
}

export default MergeControlsExample
