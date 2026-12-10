import * as React from "react"

import { WebhookDetail } from "@kumi/ui/webhook-detail"
import { Button } from "@kumi/ui/button"

export default function WebhookDetailDemo() {
  const [failed, setFailed] = React.useState(false)

  return (
    <div className="flex w-full max-w-xl flex-col items-start gap-3">
      <div className="flex gap-2" role="group" aria-label="Delivery outcome">
        <Button variant={failed ? "ghost" : "default"} size="sm" onClick={() => setFailed(false)}>
          Delivered
        </Button>
        <Button variant={failed ? "default" : "ghost"} size="sm" onClick={() => setFailed(true)}>
          Failed
        </Button>
      </div>
      <WebhookDetail
        deliveryId="wh_9f31ka"
        event="invoice.paid"
        endpoint="https://hooks.kumi.dev/invoices"
        status={failed ? 500 : 200}
        deliveredAt="08:42:11"
        payload={{ id: "inv_1042", amount: 4200, currency: "usd", paid: true }}
        headers={{
          "content-type": "application/json",
          "webhook-id": "wh_9f31ka",
          "webhook-signature": "v1,9f2...",
        }}
        attempts={
          failed
            ? [
                { at: "08:41:52", status: 500, durationMs: 812, message: "upstream timeout" },
                { at: "08:42:11", status: 503, durationMs: 204, message: "service unavailable" },
              ]
            : [{ at: "08:42:11", status: 200, durationMs: 143 }]
        }
        onRetry={() => setFailed(false)}
      />
    </div>
  )
}
