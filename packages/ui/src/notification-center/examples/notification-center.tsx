import * as React from "react"

import { NotificationCenter, type NotificationItem } from "@kumi/ui/notification-center"

const PHASES: NotificationItem[][] = [
  [
    { id: "1", title: "Deploy complete", body: "AETHLON-02 / REV 2.4.0 is live.", time: "08:41", unread: true },
    { id: "2", title: "Relay offline", body: "RELAY-B77C missed two heartbeats.", time: "08:12", unread: true },
    { id: "3", title: "Run approved", body: "Vector search approved by operator." },
  ],
  [
    { id: "4", title: "Budget at 80%", body: "Token budget for this run is nearly spent.", time: "09:02", unread: true },
    { id: "1", title: "Deploy complete", body: "AETHLON-02 / REV 2.4.0 is live.", time: "08:41" },
  ],
  [],
]

/* Living preview: cycles the feed (two unread, one unread, empty) every
   2.6s so the unread dot, count and empty state visibly change. Pauses on
   hover/focus, hands over permanently on the first bell interaction, and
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

  return {
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: () => setEngaged(true),
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") setEngaged(true)
      },
    },
  }
}

export default function NotificationCenterDemo() {
  const [phase, setPhase] = React.useState(0)
  const loop = useLivingLoop(() => setPhase((current) => (current + 1) % PHASES.length))

  return (
    <div {...loop.loopProps}>
      <NotificationCenter notifications={PHASES[phase]} />
    </div>
  )
}
