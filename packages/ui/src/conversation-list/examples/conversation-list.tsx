import * as React from "react"

import { ConversationList } from "@kumi/ui/conversation-list"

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

const ORDER = ["runs", "telemetry", "brief"] as const

export default function ConversationListDemo() {
  const [activeId, setActiveId] = React.useState<string>("runs")
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % ORDER.length
    setActiveId(ORDER[indexRef.current])
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-sm">
      <ConversationList
        activeId={activeId}
        onSelect={(id) => {
          loop.handOver()
          setActiveId(id)
        }}
        conversations={[
          { id: "runs", title: "Refactor settings page", preview: "Type checking passed", time: "08:41", unread: 2 },
          { id: "telemetry", title: "Relay telemetry audit", preview: "RELAY-B77C missed heartbeats", time: "07:12" },
          { id: "brief", title: "Operator brief draft", preview: "Waiting for approval", time: "YDAY" },
        ]}
      />
    </div>
  )
}
