import * as React from "react"
import { ZapIcon as Lightning, MinusIcon as Minus, PlusIcon as Plus } from "@kumi/icons"

import { BatteryMeter } from "@kumi/ui/battery-meter"

const buttonClass =
  "inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-3 text-sm font-normal text-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none"

const STEPS = [
  { value: 72, charging: false },
  { value: 82, charging: true },
  { value: 64, charging: true },
  { value: 48, charging: false },
]

export default function BatteryMeterDemo() {
  const [step, setStep] = React.useState(0)
  const [manual, setManual] = React.useState<{ value: number; charging: boolean } | null>(null)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  const shown = manual ?? STEPS[step]

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reducedMotion) return undefined
    const id = window.setInterval(() => setStep((value) => (value + 1) % STEPS.length), 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  return (
    <div
      className="flex flex-col items-start gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <BatteryMeter value={shown.value} label="Gateway battery" charging={shown.charging} variant="boxed" />
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-label="Decrease charge"
          onClick={() => setManual({ value: Math.max(0, shown.value - 10), charging: shown.charging })}
          className={buttonClass}
        >
          <Minus size={14} weight="light" aria-hidden /> 10%
        </button>
        <button
          type="button"
          aria-label="Increase charge"
          onClick={() => setManual({ value: Math.min(100, shown.value + 10), charging: shown.charging })}
          className={buttonClass}
        >
          <Plus size={14} weight="light" aria-hidden /> 10%
        </button>
        <button
          type="button"
          aria-pressed={shown.charging}
          onClick={() => setManual({ value: shown.value, charging: !shown.charging })}
          className={buttonClass}
        >
          <Lightning size={14} weight="light" aria-hidden /> Charging
        </button>
      </div>
    </div>
  )
}
