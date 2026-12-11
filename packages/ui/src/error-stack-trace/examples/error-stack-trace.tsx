import * as React from "react"

import { ErrorStackTrace } from "@kumi/ui/error-stack-trace"
import type { StackFrame } from "@kumi/ui/error-stack-trace"

const STEPS: { error: string; frames: StackFrame[] }[] = [
  {
    error: "TypeError: Cannot read properties of undefined (reading 'agent')",
    frames: [
      { fn: "renderRun", file: "run-view.tsx", line: 42 },
      { fn: "RelayCard", file: "relay-card.tsx", line: 18 },
      { fn: "App", file: "main.tsx", line: 9 },
    ],
  },
  {
    error: "ReferenceError: session is not defined",
    frames: [
      { fn: "loadSession", file: "session.ts", line: 31 },
      { fn: "App", file: "main.tsx", line: 12 },
    ],
  },
  {
    error: "TypeError: Failed to fetch (/v1/invoices)",
    frames: [
      { fn: "fetchInvoices", file: "api.ts", line: 64 },
      { fn: "InvoicesPage", file: "invoices.tsx", line: 27 },
      { fn: "App", file: "main.tsx", line: 9 },
    ],
  },
]

export default function ErrorStackTraceDemo() {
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
      className="w-full max-w-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <ErrorStackTrace error={STEPS[step].error} frames={STEPS[step].frames} />
    </div>
  )
}
