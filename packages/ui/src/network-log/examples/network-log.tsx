import * as React from "react"

import { NetworkLog } from "@kumi/ui/network-log"
import type { NetworkLogEntry } from "@kumi/ui/network-log"

const SAMPLE: NetworkLogEntry[] = [
  { id: "e1", method: "GET", url: "/api/orders?limit=20", status: 200, durationMs: 84, timestamp: "08:42:01", sizeBytes: 12400 },
  { id: "e2", method: "POST", url: "/api/checkout", status: 201, durationMs: 212, timestamp: "08:42:04", sizeBytes: 640 },
  { id: "e3", method: "GET", url: "/api/orders/42", status: 404, durationMs: 41, timestamp: "08:42:07", sizeBytes: 188 },
  { id: "e4", method: "POST", url: "/api/checkout/retry", status: 502, durationMs: 1840, timestamp: "08:42:11", sizeBytes: 96 },
]

export default function NetworkLogDemo() {
  const [entries, setEntries] = React.useState(SAMPLE)
  const [last, setLast] = React.useState("—")
  return (
    <div className="flex w-full max-w-2xl flex-col gap-2">
      <NetworkLog entries={entries} onSelectEntry={(e) => setLast(`${e.method} ${e.status}`)} />
      <button
        type="button"
        onClick={() =>
          setEntries((prev) => [
            ...prev,
            { id: `e${prev.length + 1}-${Date.now()}`, method: "GET", url: "/api/health", status: 200, durationMs: 18, timestamp: "08:42:30", sizeBytes: 42 },
          ])
        }
        className="w-fit rounded-lg px-2 py-1 text-sm font-normal text-brand outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        Append a health check
      </button>
      <p className="font-dotmatrix text-xs text-muted-foreground">LAST SELECTED: {last}</p>
    </div>
  )
}
