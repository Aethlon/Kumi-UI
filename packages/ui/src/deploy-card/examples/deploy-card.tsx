import * as React from "react"

import { DeployCard } from "@kumi/ui/deploy-card"
import type { DeployStatus } from "@kumi/ui/deploy-card"

interface DeployState {
  status: DeployStatus
  progress: number
}

const START: DeployState = { status: "deploying", progress: 18 }

export function DeployCardExample() {
  const [state, setState] = React.useState<DeployState>(START)
  const [handoff, setHandoff] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const rollbackTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => {
    if (handoff || paused || state.status !== "deploying") return
    if (typeof window === "undefined" || !window.matchMedia) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => {
      setState((current) => {
        if (current.progress >= 100) return START
        const progress = Math.min(100, current.progress + 34)
        return { status: progress >= 100 ? "live" : "deploying", progress }
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [handoff, paused, state.status])

  React.useEffect(
    () => () => {
      if (rollbackTimer.current) clearTimeout(rollbackTimer.current)
    },
    [],
  )

  function redeploy() {
    setHandoff(true)
    setState(START)
  }

  return (
    <div
      className="grid w-full max-w-md gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <DeployCard
        title="api-gateway"
        environment="Production"
        target="eks-eu-west-1"
        version="v2.4.1"
        region="eu-west-1"
        deployedAt={state.status === "live" ? "08:42" : undefined}
        status={state.status}
        progress={state.progress}
        onRollback={() => {
          setHandoff(true)
          setState({ status: "rolling-back", progress: state.progress })
          rollbackTimer.current = setTimeout(
            () => setState({ status: "rolled-back", progress: 0 }),
            1200,
          )
        }}
      />
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={redeploy}
          className="inline-flex h-11 items-center rounded-lg border border-border/35 bg-background px-3 text-sm font-normal text-foreground transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] sm:h-8 motion-reduce:transition-none"
        >
          Redeploy
        </button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {state.status.toUpperCase()} · {Math.round(state.progress)}%
        </p>
      </div>
    </div>
  )
}

export default DeployCardExample
