import { useEffect, useRef, useState } from "react"
import { MinusIcon as Minus, PlusIcon as Plus } from "@kumi/icons"

import { ToolUsageMeter } from "@kumi/ui/tool-usage-meter"

/* Living example: cycles call counts across the warning threshold every 2.6s,
   pauses on hover/focus, hands over on interaction, and parks under
   prefers-reduced-motion. */
const STEPS = [8, 18, 22, 25, 27]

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
      <button type="button" aria-label="Decrease calls" onClick={onMinus} className="inline-flex size-11 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.96] motion-reduce:transition-none sm:size-8">
        <Minus size={14} weight="light" aria-hidden />
      </button>
      <button type="button" aria-label="Increase calls" onClick={onPlus} className="inline-flex size-11 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.96] motion-reduce:transition-none sm:size-8">
        <Plus size={14} weight="light" aria-hidden />
      </button>
    </div>
  )
}

export function ToolUsageMeterExample() {
  const [used, setUsed] = useState(18)
  const loop = useLivingLoop(() => {
    setUsed((value) => STEPS.find((step) => step > value) ?? STEPS[0])
  })

  return (
    <div className="grid w-full max-w-md gap-4" {...loop.bind}>
      <ToolUsageMeter used={used} limit={25} />
      <Stepper
        onMinus={() => setUsed((value) => Math.max(0, value - 1))}
        onPlus={() => setUsed((value) => Math.min(30, value + 1))}
      />
      <ToolUsageMeter label="Search calls" used={27} limit={25} />
    </div>
  )
}

export default ToolUsageMeterExample
