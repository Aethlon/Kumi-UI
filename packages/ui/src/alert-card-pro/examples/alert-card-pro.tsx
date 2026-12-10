import * as React from "react"

import { AlertCardPro } from "@kumi/ui/alert-card-pro"

export function AlertCardProExample() {
  const [acked, setAcked] = React.useState<Record<string, boolean>>({})

  function ack(id: string) {
    setAcked((current) => ({ ...current, [id]: true }))
  }

  function reset() {
    setAcked({})
  }

  return (
    <div className="grid w-full max-w-md gap-3">
      <AlertCardPro
        title="Checkout latency above threshold"
        message="p95 latency is 840 ms for the last 10 minutes (threshold 500 ms)."
        level="warning"
        source="checkout-api"
        firedAt="08:42"
        acknowledged={Boolean(acked.checkout)}
        acknowledgedBy="you"
        acknowledgedAt={acked.checkout ? "08:44" : undefined}
        onAcknowledge={() => ack("checkout")}
      />
      <AlertCardPro
        title="Disk usage above 90%"
        message="worker-3 will stop accepting jobs in about 20 minutes."
        level="critical"
        source="worker-3"
        firedAt="08:39"
        acknowledged={Boolean(acked.disk)}
        acknowledgedBy="you"
        acknowledgedAt={acked.disk ? "08:45" : undefined}
        onAcknowledge={() => ack("disk")}
      />
      <button
        type="button"
        onClick={reset}
        className="inline-flex h-8 w-fit items-center rounded-lg border border-border/35 bg-background px-2.5 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        Reset acknowledgements
      </button>
    </div>
  )
}
