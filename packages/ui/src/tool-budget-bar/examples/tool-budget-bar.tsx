import { useEffect, useRef, useState } from "react"
import { MinusIcon as Minus, PlusIcon as Plus } from "@kumi/icons"

import { ToolBudgetBar } from "@kumi/ui/tool-budget-bar"

/* Living example: cycles representative budget levels every 2.6s, pauses on
   hover/focus, and hands over permanently once the user touches the stepper.
   The loop is parked under prefers-reduced-motion. */
const STEPS = [4200, 6400, 8600, 9900, 10600]
const LIMIT = 10000

function useLivingLoop(advance: () => void, intervalMs = 2600) {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [handedOver, setHandedOver] = useState(false)
  const advanceRef = useRef(advance)

  useEffect(() => {
    advanceRef.current = advance
  })

  useEffect(() => {
    if (handedOver || hovered || focused || typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => advanceRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [handedOver, hovered, focused, intervalMs])

  return {
    handOver: () => setHandedOver(true),
    bind: {
      onPointerEnter: () => setHovered(true),
      onPointerLeave: () => setHovered(false),
      onFocusCapture: () => setFocused(true),
      onBlurCapture: () => setFocused(false),
      onClickCapture: () => setHandedOver(true),
    },
  }
}

function Stepper({ onMinus, onPlus }: { onMinus: () => void; onPlus: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label="Decrease usage" onClick={onMinus} className="inline-flex size-11 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.96] motion-reduce:transition-none sm:size-8">
        <Minus size={14} weight="light" aria-hidden />
      </button>
      <button type="button" aria-label="Increase usage" onClick={onPlus} className="inline-flex size-11 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.96] motion-reduce:transition-none sm:size-8">
        <Plus size={14} weight="light" aria-hidden />
      </button>
    </div>
  )
}

export function ToolBudgetBarExample() {
  const [used, setUsed] = useState(STEPS[1])
  const loop = useLivingLoop(() => {
    setUsed((value) => STEPS.find((step) => step > value) ?? STEPS[0])
  })

  return (
    <div className="grid w-full max-w-md gap-4" {...loop.bind}>
      <ToolBudgetBar used={used} limit={LIMIT} unitLabel="tokens" />
      <Stepper
        onMinus={() => setUsed((value) => Math.max(0, value - 800))}
        onPlus={() => setUsed((value) => Math.min(12000, value + 800))}
      />
      <ToolBudgetBar label="Fetch budget" used={920} limit={1000} unitLabel="calls" />
    </div>
  )
}

export default ToolBudgetBarExample
