import { WebhookLog } from "@/components/ui/webhook-log"

export default function WebhookLogDemo() {
  return (
    <WebhookLog
      onRetry={() => undefined}
      deliveries={[
        {
          id: "DEL_9F31A",
          url: "https://api.kumi.dev/hooks/runs",
          method: "POST",
          status: 202,
          time: "08:41:32",
          event: "run.completed",
          headers: {
            "content-type": "application/json",
            "x-signature": "sha256=9f31a…",
          },
          body: JSON.stringify({ run_id: "RUN_013", status: "completed" }, null, 2),
        },
        {
          id: "DEL_9F2C0",
          url: "https://hooks.example.com/invoice-paid",
          method: "POST",
          status: 404,
          time: "08:39:07",
          event: "invoice.paid",
          headers: {
            "content-type": "application/json",
            "x-delivery-id": "DEL_9F2C0",
          },
          body: JSON.stringify({ invoice: "INV_2048", error: "endpoint not found" }, null, 2),
        },
        {
          id: "DEL_9F1B8",
          url: "https://hooks.example.com/runs",
          method: "POST",
          status: 500,
          time: "08:36:51",
          event: "run.failed",
          headers: {
            "content-type": "application/json",
            "x-delivery-id": "DEL_9F1B8",
          },
          body: JSON.stringify({ run_id: "RUN_011", error: "internal error" }, null, 2),
        },
        {
          id: "DEL_9F0D4",
          url: "https://api.kumi.dev/hooks/relay-heartbeat",
          method: "GET",
          status: 200,
          time: "08:34:12",
          event: "relay.heartbeat",
        },
      ]}
    />
  )
}
