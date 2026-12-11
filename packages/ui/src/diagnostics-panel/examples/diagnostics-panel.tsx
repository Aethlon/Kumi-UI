import * as React from "react"

import { DiagnosticsPanel } from "@kumi/ui/diagnostics-panel"
import type { Diagnostic } from "@kumi/ui/diagnostics-panel"

const STEPS: Diagnostic[][] = [
  [
    { severity: "error", message: "Property 'accent' does not exist on type 'Theme'", file: "settings.tsx", line: 42 },
    { severity: "warning", message: "Unused import 'useMemo'", file: "App.tsx", line: 7 },
    { severity: "info", message: "Deprecated prop 'variant' - use 'tone'", file: "panel.tsx", line: 18 },
  ],
  [
    { severity: "warning", message: "Unused import 'useMemo'", file: "App.tsx", line: 7 },
    { severity: "info", message: "Deprecated prop 'variant' - use 'tone'", file: "panel.tsx", line: 18 },
  ],
  [],
]

export default function DiagnosticsPanelDemo() {
  const [step, setStep] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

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
      className="w-full max-w-md"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <DiagnosticsPanel diagnostics={STEPS[step]} />
    </div>
  )
}
