import * as React from "react"

import { RequestCard } from "@kumi/ui/request-card"

export default function RequestCardDemo() {
  const [copied, setCopied] = React.useState("")
  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <RequestCard
        method="POST"
        url="https://api.kumi.dev/v1/checkout?coupon=WELCOME10"
        queryParams={{ coupon: "WELCOME10", currency: "USD" }}
        headers={[
          { name: "content-type", value: "application/json" },
          { name: "authorization", value: "Bearer ••••••••" },
          { name: "idempotency-key", value: "pay_8f2ka91" },
        ]}
        body={'{\n  "amountCents": 12900,\n  "currency": "USD"\n}'}
        onCopy={setCopied}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {copied ? `COPIED: ${copied}` : "COPY URL FOR CURL-STYLE DEBUGGING"}
      </p>
    </div>
  )
}
