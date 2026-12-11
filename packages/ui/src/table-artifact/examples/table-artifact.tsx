import * as React from "react"

import { TableArtifact } from "@kumi/ui/table-artifact"

/* Living preview: deterministic 2.6s autoplay of the primary state change.
   Pauses on hover/focus, hands over permanently on first interaction,
   static under prefers-reduced-motion. Timers cleaned up on unmount. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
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
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const COLUMNS = [
  { key: "relay", label: "Relay" },
  { key: "runs", label: "Runs" },
  { key: "cost", label: "Cost" },
]

const STAGES = [
  {
    version: "V2",
    rows: [
      { relay: "relay-07", runs: 128, cost: "$12.40" },
      { relay: "relay-12", runs: 94, cost: "$9.10" },
      { relay: "relay-03", runs: 61, cost: "$5.85" },
    ],
  },
  {
    version: "V3",
    rows: [
      { relay: "relay-07", runs: 142, cost: "$13.05" },
      { relay: "relay-12", runs: 101, cost: "$9.80" },
      { relay: "relay-03", runs: 77, cost: "$7.20" },
    ],
  },
  {
    version: "V4",
    rows: [
      { relay: "relay-07", runs: 139, cost: "$12.75" },
      { relay: "relay-12", runs: 118, cost: "$11.40" },
      { relay: "relay-03", runs: 69, cost: "$6.55" },
    ],
  },
] as const

export default function TableArtifactDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage] ?? STAGES[0]

  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <TableArtifact
        title="Run cost by relay"
        version={current.version}
        columns={COLUMNS}
        rows={[...current.rows]}
      />
    </div>
  )
}
