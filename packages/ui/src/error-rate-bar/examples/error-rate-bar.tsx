import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { ErrorRateBar } from "@kumi/ui/error-rate-bar"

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

export function ErrorRateBarExample() {
  const [rate, setRate] = useState(0.4)
  return (
    <div className="grid w-full max-w-md gap-4">
      <ErrorRateBar rate={rate} errors={21} total={5000} />
      <Stepper onMinus={() => setRate((v) => Math.max(0, Math.round((v - 0.15) * 100) / 100))} onPlus={() => setRate((v) => Math.min(2, Math.round((v + 0.15) * 100) / 100))} />
      <ErrorRateBar label="Checkout errors" rate={1.24} errors={62} total={5000} />
    </div>
  )
}

export default ErrorRateBarExample
