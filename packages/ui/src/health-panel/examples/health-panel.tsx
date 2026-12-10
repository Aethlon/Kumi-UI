import * as React from "react"

import { HealthPanel, type ServiceHealth, type ServiceHealthStatus } from "@kumi/ui/health-panel"

/* Living example: autoplay the primary state change, pause on hover/focus,
   hand over permanently on interaction, and stay static under reduced motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step

  React.useEffect(() => {
    if (engaged || paused || typeof window === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, intervalMs])

  return {
    engaged,
    engage: () => setEngaged(true),
    pauseProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
    },
  }
}

const PHASES: ServiceHealthStatus[] = ["degraded", "healthy", "down"]
const LATENCY = [187, 61, 999]

const SERVICES: ServiceHealth[] = [
  { id: "api", name: "API", status: "healthy", latencyMs: 42, uptime: "99.98%" },
  { id: "checkout", name: "Checkout", status: "healthy", latencyMs: 88, uptime: "99.95%" },
  { id: "db", name: "Database", status: "degraded", latencyMs: 187, uptime: "99.90%" },
  { id: "queue", name: "Queue", status: "healthy", latencyMs: 9, uptime: "100%" },
  { id: "search", name: "Search", status: "maintenance", latencyMs: 12 },
  { id: "billing", name: "Billing", status: "healthy", latencyMs: 64, uptime: "99.99%" },
]

export function HealthPanelExample() {
  const [tick, setTick] = React.useState(0)
  const [manual, setManual] = React.useState<number | null>(null)
  const loop = useLivingLoop(() => setTick((value) => value + 1))
  const phase = manual ?? tick % PHASES.length
  const services = SERVICES.map((service) =>
    service.id === "db"
      ? { ...service, status: PHASES[phase], latencyMs: LATENCY[phase] }
      : service,
  )

  return (
    <div className="grid w-full max-w-md gap-3" {...loop.pauseProps}>
      <HealthPanel services={services} />
      <button
        type="button"
        onClick={() => {
          loop.engage()
          setManual((phase + 1) % PHASES.length)
        }}
        className="inline-flex min-h-11 w-fit items-center rounded-lg border border-border/35 bg-background px-3 text-sm font-normal text-foreground transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none sm:min-h-8"
      >
        Advance database state
      </button>
    </div>
  )
}

export default HealthPanelExample
