import * as React from "react"

import { DeployCard } from "@kumi/ui/deploy-card"
import type { DeployStatus } from "@kumi/ui/deploy-card"

export function DeployCardExample() {
  const [status, setStatus] = React.useState<DeployStatus>("deploying")
  const [progress, setProgress] = React.useState(18)

  React.useEffect(() => {
    if (status !== "deploying") return
    const timer = setInterval(() => {
      setProgress((value) => {
        if (value >= 100) {
          setStatus("live")
          return 100
        }
        return value + 14
      })
    }, 450)
    return () => clearInterval(timer)
  }, [status])

  const rollbackTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(
    () => () => {
      if (rollbackTimer.current) clearTimeout(rollbackTimer.current)
    },
    [],
  )

  function redeploy() {
    setProgress(0)
    setStatus("deploying")
  }

  return (
    <div className="grid w-full max-w-md gap-3">
      <DeployCard
        title="api-gateway"
        environment="Production"
        target="eks-eu-west-1"
        version="v2.4.1"
        region="eu-west-1"
        deployedAt={status === "live" ? "08:42" : undefined}
        status={status}
        progress={progress}
        onRollback={() => {
          setStatus("rolling-back")
          rollbackTimer.current = setTimeout(() => setStatus("rolled-back"), 1200)
        }}
      />
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={redeploy}
          className="inline-flex h-8 items-center rounded-lg border border-border/35 bg-background px-2.5 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          Redeploy
        </button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {status.toUpperCase()}
        </p>
      </div>
    </div>
  )
}
