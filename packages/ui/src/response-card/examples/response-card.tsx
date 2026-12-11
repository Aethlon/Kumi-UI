import * as React from "react"

import { ResponseCard } from "@kumi/ui/response-card"

const SCENARIOS = [
  {
    status: 201,
    statusText: "Created",
    durationMs: 212,
    sizeBytes: 640,
    body: '{\n  "id": "ord_42",\n  "status": "pending",\n  "totalCents": 12900\n}',
  },
  {
    status: 200,
    statusText: "OK",
    durationMs: 98,
    sizeBytes: 512,
    body: '{\n  "id": "ord_42",\n  "status": "complete",\n  "totalCents": 12900\n}',
  },
  {
    status: 404,
    statusText: "Not Found",
    durationMs: 41,
    sizeBytes: 188,
    body: '{\n  "error": "not_found",\n  "id": "ord_42"\n}',
  },
] as const

export default function ResponseCardDemo() {
  const [copied, setCopied] = React.useState(false)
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
    const id = window.setInterval(() => {
      setStep((current) => (current + 1) % SCENARIOS.length)
    }, 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  const scenario = SCENARIOS[step]
  return (
    <div
      className="flex w-full max-w-xl flex-col gap-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <ResponseCard
        status={scenario.status}
        statusText={scenario.statusText}
        durationMs={scenario.durationMs}
        sizeBytes={scenario.sizeBytes}
        headers={[
          { name: "content-type", value: "application/json" },
          { name: "x-request-id", value: "req_8f2ka91" },
        ]}
        body={scenario.body}
        onCopy={() => setCopied(true)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {copied ? "BODY COPIED TO CLIPBOARD" : "SWITCH TO HEADERS, THEN COPY THE BODY"}
      </p>
    </div>
  )
}
