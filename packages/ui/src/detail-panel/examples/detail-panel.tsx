import * as React from "react"

import { DetailPanel } from "@kumi/ui/detail-panel"

export default function DetailPanelDemo() {
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <DetailPanel
        title="Relay 0420"
        description="EU shard, rack B4"
        status="Healthy"
        fields={[
          { id: "endpoint", label: "Endpoint", value: "relay-0420.kumi.example", meta: "37.42 / -122.08" },
          { id: "uptime", label: "Uptime", value: "99.98%", meta: "LAST 30D" },
        ]}
        primaryActionLabel="Restart relay"
        secondaryActionLabel="View logs"
        onCopy={(value) => setLast("copied " + value)}
        onPrimary={() => setLast("restart queued")}
        onSecondary={() => setLast("logs opened")}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
