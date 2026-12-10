import { useState } from "react"

import { MonitorCard } from "@kumi/ui/monitor-card"

export function MonitorCardExample() {
  const [down, setDown] = useState(false)
  const [checks, setChecks] = useState(0)
  return (
    <div className="grid w-full max-w-md gap-4">
      <MonitorCard
        name="API health check"
        target="api.example.com/health"
        status={down ? "down" : "up"}
        uptime={down ? 99.31 : 99.98}
        latencyMs={down ? undefined : 42}
        lastChecked="08:42"
        intervalLabel="60S"
        onCheckNow={() => setChecks((c) => c + 1)}
      />
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setDown((d) => !d)}
          className="inline-flex h-8 items-center rounded-lg border border-border/35 bg-card px-3 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
        >
          {down ? "Restore service" : "Simulate outage"}
        </button>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">MANUAL CHECKS {checks}</p>
      </div>
      <MonitorCard name="Checkout flow" target="checkout.example.com" status="degraded" uptime={99.41} latencyMs={640} lastChecked="08:41" />
    </div>
  )
}

export default MonitorCardExample
