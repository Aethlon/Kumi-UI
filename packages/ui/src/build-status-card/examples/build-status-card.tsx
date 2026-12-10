import * as React from "react"

import { BuildStatusCard } from "@kumi/ui/build-status-card"
import type { BuildStatus, BuildStep } from "@kumi/ui/build-status-card"

const ALL_STEPS: Array<Omit<BuildStep, "status">> = [
  { id: "install", label: "Install dependencies" },
  { id: "typecheck", label: "Typecheck" },
  { id: "test", label: "Run tests" },
  { id: "package", label: "Package artifact" },
]

export function BuildStatusCardExample() {
  const [index, setIndex] = React.useState(-1)
  const [failed, setFailed] = React.useState(false)

  React.useEffect(() => {
    if (index < 0 || index >= ALL_STEPS.length) return
    const timer = setTimeout(() => setIndex((value) => value + 1), 650)
    return () => clearTimeout(timer)
  }, [index])

  const running = index >= 0 && index < ALL_STEPS.length && !failed
  const done = index >= ALL_STEPS.length && !failed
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
    setFailed(false)
    setIndex(0)
  }

  function failCurrent() {
    if (index < 0) return
    setFailed(true)
  }

  return (
    <div className="grid w-full max-w-md gap-3">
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
          className="inline-flex h-8 items-center rounded-lg border border-border/35 bg-background px-2.5 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          {running ? "Restart build" : "Run build"}
        </button>
        <button
          type="button"
          onClick={failCurrent}
          disabled={!running}
          className="inline-flex h-8 items-center rounded-lg border border-border/35 bg-background px-2.5 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
        >
          Fail current step
        </button>
      </div>
    </div>
  )
}
