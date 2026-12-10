import * as React from "react"

import { JsonView } from "@kumi/ui/json-view"
import { Button } from "@kumi/ui/button"

const INVOICE = {
  id: "inv_1042",
  amount: 4200,
  currency: "usd",
  paid: true,
  customer: { id: "cus_77", email: "billing@acme.dev", region: "eu-west-1" },
  lines: [{ sku: "pro-monthly", qty: 2 }],
}

const FAILURE = {
  error: "upstream_timeout",
  status: 500,
  retryable: true,
  hint: "Safe to retry with the same idempotency key",
}

export default function JsonViewDemo() {
  const [variant, setVariant] = React.useState<"invoice" | "failure">("invoice")

  return (
    <div className="flex w-full max-w-xl flex-col items-start gap-3">
      <div className="flex gap-2" role="group" aria-label="Payload sample">
        <Button variant={variant === "invoice" ? "default" : "ghost"} size="sm" onClick={() => setVariant("invoice")}>
          Invoice
        </Button>
        <Button variant={variant === "failure" ? "default" : "ghost"} size="sm" onClick={() => setVariant("failure")}>
          Failure
        </Button>
      </div>
      <JsonView data={variant === "invoice" ? INVOICE : FAILURE} filename="payload.json" />
    </div>
  )
}
