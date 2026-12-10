import * as React from "react"

import { Button } from "@kumi/ui/button"
import { NetworkPanel } from "@kumi/ui/network-panel"
import type { NetworkPanelRequest } from "@kumi/ui/network-panel"

const SAMPLE: NetworkPanelRequest[] = [
  { id: "r1", method: "GET", url: "https://api.kumi.dev/v1/orders?limit=20", status: 200, durationMs: 84, sizeBytes: 12400, startedAt: "08:42:01" },
  { id: "r2", method: "POST", url: "https://api.kumi.dev/v1/checkout", status: 201, durationMs: 212, sizeBytes: 640, startedAt: "08:42:04" },
  { id: "r3", method: "GET", url: "https://api.kumi.dev/v1/orders/42", status: 404, durationMs: 41, sizeBytes: 188, startedAt: "08:42:07" },
  { id: "r4", method: "DELETE", url: "https://api.kumi.dev/v1/cart/items/9", status: 500, durationMs: 930, sizeBytes: 96, startedAt: "08:42:09" },
]

export default function NetworkPanelDemo() {
  const [requests, setRequests] = React.useState(SAMPLE)
  const [last, setLast] = React.useState("—")
  return (
    <div className="flex w-full max-w-2xl flex-col gap-2">
      <NetworkPanel requests={requests} onSelectRequest={(r) => setLast(`${r.method} ${r.status}`)} onClear={() => setRequests([])} />
      {requests.length === 0 ? (
        <Button type="button" size="sm" className="w-fit" onClick={() => setRequests(SAMPLE)}>Restore sample requests</Button>
      ) : null}
      <p className="font-dotmatrix text-xs text-muted-foreground">LAST SELECTED: {last}</p>
    </div>
  )
}
