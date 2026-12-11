import * as React from "react"

import { PropsInspector, type PropsInspectorRow } from "@kumi/ui/props-inspector"

const ROWS: PropsInspectorRow[] = [
  { id: "label", name: "label", type: "string", value: '"Pay now"', required: true, description: "Button caption" },
  { id: "amount", name: "amountCents", type: "number", value: "12900", required: true },
  { id: "currency", name: "currency", type: '"USD" | "EUR"', value: '"USD"' },
  { id: "loading", name: "loading", type: "boolean", value: "false" },
  { id: "onPay", name: "onPay", type: "() => void", value: "(fn) => …", description: "Called on click" },
]

export default function PropsInspectorDemo() {
  const [last, setLast] = React.useState("—")
  const [selectedId, setSelectedId] = React.useState<string | undefined>("label")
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
      setSelectedId((current) => {
        const index = ROWS.findIndex((row) => row.id === current)
        return ROWS[(index + 1) % ROWS.length].id
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  return (
    <div
      className="flex w-full max-w-2xl flex-col gap-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <PropsInspector
        title="CheckoutButton props"
        selectedId={selectedId}
        onRowSelect={(r) => {
          setSelectedId(r.id)
          setLast(r.name)
        }}
        rows={ROWS}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">LAST SELECTED: {last}</p>
    </div>
  )
}
