import * as React from "react"

import { NetworkPanel } from "@kumi/ui/network-panel"
import type { NetworkPanelRequest } from "@kumi/ui/network-panel"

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

const SAMPLE: NetworkPanelRequest[] = [
  { id: "r1", method: "GET", url: "https://api.kumi.dev/v1/orders?limit=20", status: 200, durationMs: 84, sizeBytes: 12400, startedAt: "08:42:01" },
  { id: "r2", method: "POST", url: "https://api.kumi.dev/v1/checkout", status: 201, durationMs: 212, sizeBytes: 640, startedAt: "08:42:04" },
  { id: "r3", method: "GET", url: "https://api.kumi.dev/v1/orders/42", status: 404, durationMs: 41, sizeBytes: 188, startedAt: "08:42:07" },
  { id: "r4", method: "DELETE", url: "https://api.kumi.dev/v1/cart/items/9", status: 500, durationMs: 930, sizeBytes: 96, startedAt: "08:42:09" },
]

const NEXT: Omit<NetworkPanelRequest, "id">[] = [
  { method: "GET", url: "https://api.kumi.dev/v1/health", status: 200, durationMs: 18, sizeBytes: 42, startedAt: "08:42:30" },
  { method: "GET", url: "https://api.kumi.dev/v1/orders?limit=20", status: 200, durationMs: 76, sizeBytes: 11900, startedAt: "08:42:33" },
]

export default function NetworkPanelDemo() {
  const [requests, setRequests] = React.useState(SAMPLE)
  const [last, setLast] = React.useState("—")
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    const next = NEXT[stepRef.current % NEXT.length]
    const suffix = stepRef.current
    stepRef.current += 1
    if (!next) return
    setRequests((prev) => [...prev.slice(-11), { ...next, id: `next-${suffix}` }])
  })

  return (
    <div {...loop} className="flex w-full max-w-2xl flex-col gap-2">
      <NetworkPanel requests={requests} onSelectRequest={(r) => setLast(`${r.method} ${r.status}`)} onClear={() => setRequests([])} />
      <p className="font-dotmatrix text-xs text-muted-foreground">LAST SELECTED: {last}</p>
    </div>
  )
}
