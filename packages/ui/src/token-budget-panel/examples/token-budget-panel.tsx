import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { TokenBudgetPanel } from "@kumi/ui/token-budget-panel"

function Stepper({ onMinus, onPlus }: { onMinus: () => void; onPlus: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label="Decrease system tokens" onClick={onMinus} className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50">
        <Minus size={14} weight="light" aria-hidden />
      </button>
      <button type="button" aria-label="Increase system tokens" onClick={onPlus} className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50">
        <Plus size={14} weight="light" aria-hidden />
      </button>
    </div>
  )
}

export function TokenBudgetPanelExample() {
  const [systemTokens, setSystemTokens] = useState(4200)
  return (
    <div className="grid w-full max-w-md gap-4">
      <TokenBudgetPanel
        limit={32000}
        segments={[
          { label: "System prompt", tokens: systemTokens },
          { label: "History", tokens: 18400 },
          { label: "Tool results", tokens: 3200 },
        ]}
      />
      <Stepper
        onMinus={() => setSystemTokens((v) => Math.max(0, v - 800))}
        onPlus={() => setSystemTokens((v) => Math.min(12000, v + 800))}
      />
    </div>
  )
}
