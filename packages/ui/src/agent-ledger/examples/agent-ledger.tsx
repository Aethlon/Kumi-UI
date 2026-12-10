import * as React from "react"

import { AgentLedger, type AgentLedgerEntry } from "@kumi/ui/agent-ledger"

const ENTRIES: AgentLedgerEntry[] = [
  { id: "1", action: "Created", target: "checkout/retry-backoff.ts", time: "08:43:11" },
  { id: "2", action: "Edited", target: "checkout/retry.ts", time: "08:43:40" },
  { id: "3", action: "Edited", target: "runbook-0420.md", time: "08:44:02", undone: true },
  { id: "4", action: "Renamed", target: "telemetry/export.csv → export-0420.csv", time: "08:44:31" },
  { id: "5", action: "Deleted", target: "checkout/retry-legacy.ts", time: "08:45:05" },
]

/* Calm autoplay: advance the primary state every 2.6s, pause on hover/focus,
   hand over permanently on interaction, and stay static under reduced motion. */
function useCalmLoop(steps: number, intervalMs = 2600) {
  const [tick, setTick] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [held, setHeld] = React.useState(false)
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
    if (held || paused || reduced || steps < 2) return
    const timer = window.setInterval(() => setTick((value) => (value + 1) % steps), intervalMs)
    return () => window.clearInterval(timer)
  }, [held, paused, reduced, steps, intervalMs])

  return {
    tick,
    reduced,
    holdProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDownCapture: () => setHeld(true),
      onKeyDownCapture: () => setHeld(true),
    },
  }
}

export default function AgentLedgerDemo() {
  const { tick, reduced, holdProps } = useCalmLoop(ENTRIES.length)
  const offset = reduced ? 0 : tick % ENTRIES.length
  const entries = [...ENTRIES.slice(offset), ...ENTRIES.slice(0, offset)]

  return (
    <div {...holdProps}>
      <AgentLedger key={offset} title="Run #A013F · RELAY-0420" entries={entries} />
    </div>
  )
}
