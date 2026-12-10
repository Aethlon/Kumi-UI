import { useState } from "react"
import { ArrowDown, ArrowUp } from "@phosphor-icons/react"

import { CoverageCard } from "@kumi/ui/coverage-card"

const FILES = [
  { name: "src/cart.ts", percent: 94 },
  { name: "src/checkout.ts", percent: 61 },
  { name: "src/api/client.ts", percent: 78 },
  { name: "src/util/format.ts", percent: 100 },
]

export function CoverageCardExample() {
  const [worstFirst, setWorstFirst] = useState(false)
  const sorted = [...FILES].sort((a, b) => (worstFirst ? a.percent - b.percent : b.percent - a.percent))
  return (
    <div className="grid w-full max-w-md gap-4">
      <CoverageCard coveredLines={1240} totalLines={1476} files={sorted} />
      <button
        type="button"
        aria-pressed={worstFirst}
        onClick={() => setWorstFirst((value) => !value)}
        className="inline-flex h-8 w-fit items-center gap-1.5 rounded-lg border border-border/35 bg-card px-2.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        {worstFirst ? <ArrowDown size={14} weight="light" aria-hidden /> : <ArrowUp size={14} weight="light" aria-hidden />}
        {worstFirst ? "Worst first" : "Best first"}
      </button>
      <CoverageCard title="No data yet" files={[]} />
    </div>
  )
}

export default CoverageCardExample
