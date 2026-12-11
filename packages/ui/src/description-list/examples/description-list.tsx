import * as React from "react"

import { DescriptionItem, DescriptionList } from "@kumi/ui/description-list"

const SNAPSHOTS = [
  { state: "ACTIVE", throttle: "62%", updated: "08:41:32" },
  { state: "ACTIVE", throttle: "48%", updated: "08:41:35" },
  { state: "DRAINING", throttle: "12%", updated: "08:41:38" },
] as const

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

export default function DescriptionListDemo() {
  const [cycle, setCycle] = React.useState(0)
  const loop = useLivingLoop(() => setCycle((current) => (current + 1) % SNAPSHOTS.length))
  const snapshot = SNAPSHOTS[cycle]

  return (
    <div {...loop.loopProps} className="w-full min-w-0 max-w-sm rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]">
      <DescriptionList>
        <DescriptionItem label="Relay">RELAY-0420</DescriptionItem>
        <DescriptionItem label="State">{snapshot?.state}</DescriptionItem>
        <DescriptionItem label="Throttle">{snapshot?.throttle}</DescriptionItem>
        <DescriptionItem label="Updated">
          <span className="font-dotmatrix">{snapshot?.updated}</span>
        </DescriptionItem>
      </DescriptionList>
    </div>
  )
}
