import * as React from "react"

import { AlertModal } from "@kumi/ui/alert-modal"

export default function AlertModalExample() {
  const [acknowledged, setAcknowledged] = React.useState(false)

  return (
    <div className="grid justify-items-start gap-3">
      <AlertModal
        tone="warning"
        title="Telemetry gap detected"
        description="Relay RELAY-0420 stopped reporting for 12 minutes. Buffered samples were replayed on reconnect."
        meta="REL-0420 / gap 12m"
        actionLabel="Acknowledge"
        onAction={() => setAcknowledged(true)}
      />
      {acknowledged ? (
        <p className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
          Acknowledged
        </p>
      ) : null}
    </div>
  )
}
