import * as React from "react"

import { SchemaViewer, type SchemaField } from "@kumi/ui/schema-viewer"

const SCENARIOS: { title: string; description: string; fields: SchemaField[] }[] = [
  {
    title: "Create invoice",
    description: "Request body for POST /v1/invoices.",
    fields: [
      { name: "customer_id", type: "string", required: true, description: "Workspace customer identifier" },
      { name: "amount_cents", type: "integer", required: true, description: "Total in minor currency units" },
      { name: "currency", type: "string", required: false, description: "ISO currency code", defaultValue: '"usd"' },
      { name: "idempotency_key", type: "string", required: false, description: "Dedupe key for retries" },
      { name: "legacy_ref", type: "string", required: false, description: "Replaced by customer_id", deprecated: true },
    ],
  },
  {
    title: "Create run",
    description: "Request body for POST /v1/runs.",
    fields: [
      { name: "agent", type: "string", required: true, description: "Agent identifier" },
      { name: "task", type: "string", required: true, description: "Task kind" },
      { name: "prompt", type: "string", required: false, description: "Nightly sync prompt", defaultValue: '"sync"' },
    ],
  },
  {
    title: "Update customer",
    description: "Request body for PATCH /v1/customers.",
    fields: [
      { name: "email", type: "string", required: false, description: "Billing email" },
      { name: "currency", type: "string", required: false, description: "ISO currency code", defaultValue: '"eur"' },
      { name: "legacy_ref", type: "string", required: false, description: "Replaced by customer_id", deprecated: true },
    ],
  },
]

export default function SchemaViewerDemo() {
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
      <SchemaViewer title={scenario.title} description={scenario.description} fields={scenario.fields} />
    </div>
  )
}
