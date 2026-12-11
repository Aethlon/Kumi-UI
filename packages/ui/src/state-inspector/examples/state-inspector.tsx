import * as React from "react"

import { StateInspector } from "@kumi/ui/state-inspector"

const NODES = [
  { id: "session", label: "session", value: { user: "ada", role: "admin" }, children: [
    { id: "session.user", label: "user", value: "ada@kumi.dev" },
    { id: "session.role", label: "role", value: "admin" },
    { id: "session.mfa", label: "mfaEnabled", value: true },
  ]},
  { id: "cart", label: "cart", value: [1, 2, 3], children: [
    { id: "cart.count", label: "count", value: 3 },
    { id: "cart.total", label: "totalCents", value: 12900 },
  ]},
  { id: "route", label: "route", value: "/orders/42" },
]

const SELECTABLE = ["session", "session.user", "session.role", "cart", "cart.count", "route"] as const

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function StateInspectorDemo() {
  const [last, setLast] = React.useState("—")
  const [selectedId, setSelectedId] = React.useState<string | undefined>(undefined)
  const indexRef = React.useRef(-1)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % SELECTABLE.length
    const next = SELECTABLE[indexRef.current]
    setSelectedId(next)
    setLast(next)
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-2">
      <StateInspector
        title="App State"
        nodes={NODES}
        defaultExpandedIds={["session", "cart"]}
        selectedId={selectedId}
        onSelectNode={(n) => {
          loop.handOver()
          setLast(n.id)
        }}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">LAST SELECTED: {last}</p>
    </div>
  )
}
