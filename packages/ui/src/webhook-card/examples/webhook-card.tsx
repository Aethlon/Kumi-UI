import * as React from "react"

import { WebhookCard } from "@kumi/ui/webhook-card"

export default function WebhookCardDemo() {
  const [redeliveries, setRedeliveries] = React.useState(0)
  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <WebhookCard
        event="invoice.paid"
        endpoint="https://hooks.kumi.dev/billing"
        status="failed"
        attempts={2}
        maxAttempts={5}
        signature="whsec_9f2ka91…c4"
        receivedAt="08:42:07 UTC"
        payload={{ id: "inv_1042", amountCents: 12900, currency: "USD", customer: "cus_77" }}
        onRedeliver={() => setRedeliveries((n) => n + 1)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        REDELIVER CLICKS THIS SESSION: {redeliveries}
      </p>
    </div>
  )
}
