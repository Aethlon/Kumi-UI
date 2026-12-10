import * as React from "react"

import { EndpointCard } from "@kumi/ui/endpoint-card"

export default function EndpointCardDemo() {
  const [selected, setSelected] = React.useState("/v1/invoices")

  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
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
