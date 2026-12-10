import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { QualityGateBar, type QualityGate } from "@kumi/ui/quality-gate-bar"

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

const INITIAL: QualityGate[] = [
  { id: "unit", label: "Unit tests", status: "pass", detail: "1,204 passed" },
  { id: "types", label: "Typecheck", status: "pass" },
  { id: "a11y", label: "Accessibility scan", status: "fail", detail: "2 issues" },
  { id: "e2e", label: "End-to-end", status: "pending" },
]

export function QualityGateBarExample() {
  const [gates, setGates] = useState<QualityGate[]>(INITIAL)
  const passNext = () =>
    setGates((current) => {
      const index = current.findIndex((gate) => gate.status !== "pass")
      if (index === -1) return current
      return current.map((gate, i) => (i === index ? { ...gate, status: "pass" as const, detail: undefined } : gate))
    })
  const reset = () => setGates(INITIAL)
  return (
    <div className="grid w-full max-w-md gap-4">
      <QualityGateBar gates={gates} />
      <Stepper onMinus={reset} onPlus={passNext} />
      <QualityGateBar
        label="Release gates"
        gates={[
          { id: "build", label: "Build", status: "pass" },
          { id: "lint", label: "Lint", status: "pass" },
        ]}
      />
    </div>
  )
}

export default QualityGateBarExample
