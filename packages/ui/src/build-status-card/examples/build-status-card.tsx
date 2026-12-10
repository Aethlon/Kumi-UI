import * as React from "react"

import { BuildStatusCard } from "@kumi/ui/build-status-card"
import type { BuildStatus, BuildStep } from "@kumi/ui/build-status-card"

const ALL_STEPS: Array<Omit<BuildStep, "status">> = [
  { id: "install", label: "Install dependencies" },
  { id: "typecheck", label: "Typecheck" },
  { id: "test", label: "Run tests" },
  { id: "package", label: "Package artifact" },
]

const LOOP_MS = 2400

/* Living demo loop: advances the build one step every 2.4s. Hover/focus
   pauses it, any user action hands over for good, and reduced motion never
   starts it (the initial state is already representative). */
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

export function BuildStatusCardExample() {
  // phase 0 = idle, phases 1..4 run one step at a time.
  const [phase, setPhase] = React.useState(2)
  const [failed, setFailed] = React.useState(false)
  const { handOver, pauseProps } = useLivingLoop(() => {
    setFailed(false)
    setPhase((value) => (value + 1) % (ALL_STEPS.length + 1))
  })

  const index = phase - 1
  const running = index >= 0 && index < ALL_STEPS.length && !failed
  const done = index >= ALL_STEPS.length - 1 && !failed && phase > 0
  const status: BuildStatus = failed ? "failed" : done ? "passed" : running ? "running" : "queued"

  const steps: BuildStep[] = ALL_STEPS.map((step, position) => ({
    ...step,
    status: failed && position === index
      ? "failed"
      : position < index || done
        ? "passed"
        : position === index && running
          ? "running"
          : "pending",
    duration: position < index || done ? "12s" : undefined,
  }))

  function start() {
    handOver()
    setFailed(false)
    setPhase(1)
  }

  function failCurrent() {
    handOver()
    if (index < 0) return
    setFailed(true)
  }

  return (
    <div className="grid w-full max-w-md gap-3" {...pauseProps}>
      <BuildStatusCard
        title="CI build"
        branch="main"
        commit="a13f9c2"
        status={status}
        duration={running ? "RUNNING" : done ? "48s" : failed ? "31s" : undefined}
        steps={steps}
        onRetry={start}
      />
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={start}
          className="inline-flex min-h-11 items-center rounded-lg border border-border/35 bg-background px-2.5 text-sm font-normal text-foreground transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] sm:min-h-8"
        >
          {running ? "Restart build" : "Run build"}
        </button>
        <button
          type="button"
          onClick={failCurrent}
          disabled={!running}
          className="inline-flex min-h-11 items-center rounded-lg border border-border/35 bg-background px-2.5 text-sm font-normal text-foreground transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 sm:min-h-8"
        >
          Fail current step
        </button>
      </div>
    </div>
  )
}

export default BuildStatusCardExample
