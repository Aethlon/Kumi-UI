import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { HealthScore } from "@kumi/ui/health-score"

function Stepper({ onMinus, onPlus }: { onMinus: () => void; onPlus: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label="Decrease value" onClick={onMinus} className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
        <Minus size={14} weight="light" aria-hidden />
      </button>
      <button type="button" aria-label="Increase value" onClick={onPlus} className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
        <Plus size={14} weight="light" aria-hidden />
      </button>
    </div>
  )
}

export function HealthScoreExample() {
  const [score, setScore] = useState(84)
  return (
    <div className="grid w-full max-w-md gap-4">
      <HealthScore
        score={score}
        breakdown={[
          { label: "Latency", score: Math.max(0, score - 6) },
          { label: "Errors", score: Math.min(100, score + 8) },
          { label: "Saturation", score: Math.max(0, score - 14) },
        ]}
      />
      <Stepper onMinus={() => setScore((v) => Math.max(0, v - 5))} onPlus={() => setScore((v) => Math.min(100, v + 5))} />
      <HealthScore label="Checkout health" score={38} />
    </div>
  )
}

export default HealthScoreExample
