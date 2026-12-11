import * as React from "react"

import { EndpointCard } from "@kumi/ui/endpoint-card"

const SEQUENCE = ["/v1/invoices", "/v1/invoices/:id/pay"]

export default function EndpointCardDemo() {
  const [selected, setSelected] = React.useState("/v1/invoices")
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
      setSelected((value) => {
        const index = SEQUENCE.indexOf(value)
        return SEQUENCE[(index + 1) % SEQUENCE.length] ?? SEQUENCE[0]
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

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
      <EndpointCard
        method="GET"
        path="/v1/invoices"
        summary="List invoices"
        auth="bearer"
        latencyMs={42}
        selected={selected === "/v1/invoices"}
        onSelect={() => setSelected("/v1/invoices")}
      />
      <EndpointCard
        method="POST"
        path="/v1/invoices/:id/pay"
        summary="Settle an invoice"
        auth="apiKey"
        latencyMs={118}
        selected={selected === "/v1/invoices/:id/pay"}
        onSelect={() => setSelected("/v1/invoices/:id/pay")}
      />
      <EndpointCard
        method="GET"
        path="/v1/public/status"
        summary="Service health (no auth)"
        auth="public"
        latencyMs={9}
      />
      <EndpointCard
        method="DELETE"
        path="/v0/invoices/:id"
        summary="Legacy cancel"
        auth="bearer"
        deprecated
      />
    </div>
  )
}
