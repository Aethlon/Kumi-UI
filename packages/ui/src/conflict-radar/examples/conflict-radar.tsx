import * as React from "react"

import { ConflictRadar } from "@kumi/ui/conflict-radar"

const CONFLICTS = [
  {
    file: "checkout/retry.ts",
    choices: [
      { agent: "Patcher", summary: "Cap exponential backoff at 5,000 ms with full jitter." },
      { agent: "Perf", summary: "Replace retry loop with bounded token-bucket limiter." },
    ],
  },
  {
    file: "tests/retry.test.ts",
    choices: [
      { agent: "Patcher", summary: "Assert jitter ceiling across 10 simulated 503 drops." },
      { agent: "Perf", summary: "Benchmark throughput under 50 concurrent streams." },
    ],
  },
]

const LOOP_MS = 2600

/* Living demo loop: resolves one conflict per 2.6s, then clears the board.
   Hover/focus pauses it, any pick or merge hands over for good, and reduced
   motion never starts it. */
function useLivingLoop(tick: () => void, intervalMs = LOOP_MS) {
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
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
    if (engaged || paused || reduced) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, reduced, intervalMs])

  return {
    handOver: () => setEngaged(true),
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export default function ConflictRadarDemo() {
  const [picks, setPicks] = React.useState<Record<string, string>>({})
  const [log, setLog] = React.useState("Pick a resolution for each file, then merge.")
  const { handOver, pauseProps } = useLivingLoop(() => {
    setPicks((prev) => {
      const resolved = Object.keys(prev).length
      if (resolved >= CONFLICTS.length) return {}
      const conflict = CONFLICTS[resolved]!
      const choice = conflict.choices[resolved % conflict.choices.length]!
      return { ...prev, [conflict.file]: choice.agent }
    })
  })

  return (
    <div className="grid w-full max-w-2xl gap-3" onClickCapture={handOver} {...pauseProps}>
      <ConflictRadar
        title="Concurrent worktree collisions"
        subtitle="Waiting on 2 branch picks before merge"
        conflicts={CONFLICTS}
        picks={picks}
        onPicksChange={(next) => {
          handOver()
          setPicks(next)
        }}
        onMerge={(resolved) =>
          setLog(`MERGED ${Object.keys(resolved).length} FILES · ${Object.values(resolved).join(" + ")}`)
        }
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
