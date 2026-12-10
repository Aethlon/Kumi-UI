import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { LighthouseCard } from "@kumi/ui/lighthouse-card"

export function LighthouseCardExample() {
  const [performance, setPerformance] = useState(72)
  return (
    <div className="grid w-full max-w-md gap-4">
      <LighthouseCard
        url="app.example.com"
        scores={[
          { label: "Performance", score: performance },
          { label: "Accessibility", score: 96 },
          { label: "Best practices", score: 88 },
          { label: "SEO", score: 100 },
        ]}
      />
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Decrease performance score"
          onClick={() => setPerformance((value) => Math.max(0, value - 8))}
          className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <Minus size={14} weight="light" aria-hidden />
        </button>
        <button
          type="button"
          aria-label="Increase performance score"
          onClick={() => setPerformance((value) => Math.min(100, value + 8))}
          className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <Plus size={14} weight="light" aria-hidden />
        </button>
        <span className="text-xs font-normal text-muted-foreground">Simulate an optimisation pass</span>
      </div>
      <LighthouseCard title="Empty audit" scores={[]} />
    </div>
  )
}

export default LighthouseCardExample
