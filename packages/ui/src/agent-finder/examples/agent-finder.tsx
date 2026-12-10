import * as React from "react"

import { AgentFinder, type AgentFinderAgent } from "@kumi/ui/agent-finder"

const AGENTS: AgentFinderAgent[] = [
  {
    id: "atlas",
    name: "Atlas",
    calls: [
      {
        id: "read-relay",
        name: "read_file",
        type: "read",
        size: "4.2 KB",
        duration: "0.8s",
        args: '{ path: "src/relay.ts", range: [1, 128] }',
        result: "128 lines returned · heartbeat loop at L84",
      },
      {
        id: "search-code",
        name: "search_code",
        type: "search",
        size: "1.1 KB",
        duration: "1.4s",
        args: '{ query: "heartbeat", scoped: "src/**" }',
        result: "3 matches in relay.ts, heartbeat.test.ts",
      },
      {
        id: "edit-file",
        name: "edit_file",
        type: "edit",
        size: "2.7 KB",
        duration: "2.1s",
        args: '{ path: "src/relay.ts", patch: "backoff 250ms → 500ms" }',
        result: "Applied cleanly · 1 hunk, +3 −1 lines",
      },
    ],
  },
  {
    id: "scout",
    name: "Scout",
    calls: [
      {
        id: "index-corpus",
        name: "index_corpus",
        type: "index",
        size: "18.4 MB",
        duration: "44s",
        args: '{ corpus: "workspace", chunk: 512 }',
        result: "1,284 chunks indexed · 62% coverage",
      },
      {
        id: "fetch-telemetry",
        name: "fetch_telemetry",
        type: "read",
        size: "0.9 KB",
        duration: "0.6s",
        args: '{ host: "RELAY-0420", window: "24h" }',
        result: "p95 latency 212ms · 0 dropped beats",
      },
    ],
  },
  {
    id: "relay",
    name: "Relay",
    calls: [
      {
        id: "run-tests",
        name: "run_tests",
        type: "test",
        size: "6.3 KB",
        duration: "18s",
        args: '{ suite: "checkout", filter: "heartbeat" }',
        result: "PASS 12/12 · 1.8s suite time",
      },
      {
        id: "git-diff",
        name: "git_diff",
        type: "read",
        size: "3.0 KB",
        duration: "0.4s",
        args: '{ against: "main", staged: false }',
        result: "2 files changed · +41 −9 lines",
      },
    ],
  },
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

export default function AgentFinderDemo() {
  const { tick, reduced, holdProps } = useCalmLoop(AGENTS[0].calls.length)
  const calls = reduced
    ? AGENTS[0].calls
    : AGENTS[0].calls.slice(0, 1 + (tick % AGENTS[0].calls.length))
  const agents = [{ ...AGENTS[0], calls }, ...AGENTS.slice(1)]

  return (
    <div {...holdProps}>
      <AgentFinder title="Run #4821" agents={agents} />
    </div>
  )
}
