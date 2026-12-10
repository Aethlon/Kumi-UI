import * as React from "react"

import { ChildRunRow } from "@kumi/ui/child-run-row"

const RUNS = [
  { name: "Orchestrator", task: "Ship the settings consolidation", depth: 0, runId: "A100", elapsed: "08:42" },
  { name: "Builder", task: "Rewrite the settings panels", depth: 1, runId: "A101" },
  { name: "migrator", task: "Port legacy panel stores", depth: 2, runId: "A103" },
  { name: "Reviewer", task: "Verify keyboard traversal", depth: 1, runId: "A102", elapsed: "02:05" },
] as const

const STATUS_CYCLE = ["running", "waiting", "done"] as const
const PROGRESS_CYCLE = [0, 25, 62, 100]
const LOOP_MS = 2400

/* Living demo loop: rotates one run status and grows Builder progress every
   2.4s. Hover/focus pauses it, any open action hands over for good, and
   reduced motion never starts it. */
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

export default function ChildRunRowExample() {
  const [opened, setOpened] = React.useState<string | null>(null)
  const [tick, setTick] = React.useState(0)
  const { handOver, pauseProps } = useLivingLoop(() => setTick((value) => value + 1))

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3" {...pauseProps}>
      <ul className="flex flex-col gap-1 overscroll-contain" aria-label="Nested runs">
        {RUNS.map((run, index) => (
          <ChildRunRow
            key={run.name}
            name={run.name}
            task={run.task}
            depth={run.depth}
            runId={run.runId}
            elapsed={"elapsed" in run ? run.elapsed : undefined}
            status={STATUS_CYCLE[(tick + index) % STATUS_CYCLE.length]!}
            progress={run.name === "Builder" ? PROGRESS_CYCLE[tick % PROGRESS_CYCLE.length] : undefined}
            onOpen={() => {
              handOver()
              setOpened(run.name)
            }}
          />
        ))}
      </ul>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        OPENED / {opened ? opened.toUpperCase() : "NONE"}
      </p>
    </div>
  )
}
