import * as React from "react"

import { NetworkLog } from "@kumi/ui/network-log"
import type { NetworkLogEntry } from "@kumi/ui/network-log"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

const SAMPLE: NetworkLogEntry[] = [
  { id: "e1", method: "GET", url: "/api/orders?limit=20", status: 200, durationMs: 84, timestamp: "08:42:01", sizeBytes: 12400 },
  { id: "e2", method: "POST", url: "/api/checkout", status: 201, durationMs: 212, timestamp: "08:42:04", sizeBytes: 640 },
  { id: "e3", method: "GET", url: "/api/orders/42", status: 404, durationMs: 41, timestamp: "08:42:07", sizeBytes: 188 },
  { id: "e4", method: "POST", url: "/api/checkout/retry", status: 502, durationMs: 1840, timestamp: "08:42:11", sizeBytes: 96 },
]

const NEXT: Omit<NetworkLogEntry, "id">[] = [
  { method: "GET", url: "/api/health", status: 200, durationMs: 18, timestamp: "08:42:30", sizeBytes: 42 },
  { method: "GET", url: "/api/orders?limit=20", status: 200, durationMs: 76, timestamp: "08:42:33", sizeBytes: 11900 },
  { method: "POST", url: "/api/checkout", status: 201, durationMs: 198, timestamp: "08:42:36", sizeBytes: 512 },
]

export default function NetworkLogDemo() {
  const [entries, setEntries] = React.useState(SAMPLE)
  const [last, setLast] = React.useState("—")
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    const next = NEXT[stepRef.current % NEXT.length]
    const suffix = stepRef.current
    stepRef.current += 1
    if (!next) return
    setEntries((prev) => [...prev.slice(-11), { ...next, id: `next-${suffix}` }])
  })

  return (
    <div {...loop} className="flex w-full max-w-2xl flex-col gap-2">
      <NetworkLog entries={entries} onSelectEntry={(e) => setLast(`${e.method} ${e.status}`)} />
      <p className="font-dotmatrix text-xs text-muted-foreground">LAST SELECTED: {last}</p>
    </div>
  )
}
