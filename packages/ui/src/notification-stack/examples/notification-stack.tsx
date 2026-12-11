import * as React from "react"

import {
  NotificationStack,
  type NotificationStackItem,
} from "@kumi/ui/notification-stack"

const ITEMS: NotificationStackItem[] = [
  {
    id: "deploy",
    title: "Deploy complete",
    body: "AETHLON-02 / REV 2.4.0 is live on the grid.",
  },
  {
    id: "relay",
    title: "Relay offline",
    body: "RELAY-B77C missed two heartbeats. Retry window closing.",
  },
  {
    id: "run",
    title: "Run approved",
    body: "Vector search was approved by the operator.",
  },
  {
    id: "budget",
    title: "Budget at 80%",
    body: "Token budget for this run is nearly spent.",
  },
]

/* Living preview: refills the stack once every card has been dismissed, on
   the calm 2.6s cadence. Pauses on hover/focus, hands over permanently on
   the first dismiss interaction, static under prefers-reduced-motion. */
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

export default function NotificationStackDemo() {
  const [stackKey, setStackKey] = React.useState(0)
  const [dismissed, setDismissed] = React.useState(0)
  const [lastDismissed, setLastDismissed] = React.useState<string | null>(null)
  const dismissedRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    if (dismissedRef.current >= ITEMS.length) {
      dismissedRef.current = 0
      setDismissed(0)
      setStackKey((k) => k + 1)
    }
  })

  return (
    <div {...loop.loopProps} className="grid gap-4">
      <NotificationStack
        key={stackKey}
        defaultItems={ITEMS}
        onDismiss={(item) => {
          loop.handOver()
          dismissedRef.current += 1
          setDismissed(dismissedRef.current)
          setLastDismissed(item.title)
        }}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        {dismissed > 0 && dismissed < ITEMS.length
          ? `DISMISSED: ${lastDismissed?.toUpperCase() ?? ""}`
          : dismissed >= ITEMS.length
            ? "ALL DISMISSED"
            : "NOTHING DISMISSED"}
      </p>
    </div>
  )
}
