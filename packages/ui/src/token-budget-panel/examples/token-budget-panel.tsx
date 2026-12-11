import * as React from "react"
import { MinusIcon as Minus, PlusIcon as Plus } from "@kumi/icons"

import { TokenBudgetPanel } from "@kumi/ui/token-budget-panel"

/* Living demo: one calm state change every 2.6s, paused on hover/focus and
   handed over for good once the user interacts. Off under reduced motion. */
function useLivingDemo(tick: () => void, delay = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const reduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  React.useEffect(() => {
    if (reduced || paused || handedOver) return
    const timer = window.setInterval(() => tickRef.current(), delay)
    return () => window.clearInterval(timer)
  }, [delay, handedOver, paused, reduced])
  return {
    status: handedOver ? "handed-over" : reduced ? "reduced" : paused ? "paused" : "on",
    handOver: () => setHandedOver(true),
    pauseProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

function Stepper({ onMinus, onPlus }: { onMinus: () => void; onPlus: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label="Decrease system tokens" onClick={onMinus} className="inline-flex size-11 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent active:scale-95 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:size-8">
        <Minus size={14} weight="light" aria-hidden />
      </button>
      <button type="button" aria-label="Increase system tokens" onClick={onPlus} className="inline-flex size-11 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent active:scale-95 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:size-8">
        <Plus size={14} weight="light" aria-hidden />
      </button>
    </div>
  )
}

export function TokenBudgetPanelExample() {
  const [systemTokens, setSystemTokens] = React.useState(4200)

  const living = useLivingDemo(() =>
    setSystemTokens((value) => (value >= 12000 ? 4200 : value + 800)),
  )

  return (
    <div
      data-autoplay={living.status}
      onPointerDownCapture={living.handOver}
      {...living.pauseProps}
      className="grid w-full max-w-md gap-4"
    >
      <TokenBudgetPanel
        limit={32000}
        segments={[
          { label: "System prompt", tokens: systemTokens },
          { label: "History", tokens: 18400 },
          { label: "Tool results", tokens: 3200 },
        ]}
      />
      <Stepper
        onMinus={() => {
          living.handOver()
          setSystemTokens((v) => Math.max(0, v - 800))
        }}
        onPlus={() => {
          living.handOver()
          setSystemTokens((v) => Math.min(12000, v + 800))
        }}
      />
    </div>
  )
}

export default TokenBudgetPanelExample
