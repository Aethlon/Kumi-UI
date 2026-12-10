import * as React from "react"

import { IncidentCard, type IncidentStatus } from "@kumi/ui/incident-card"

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

const STATUSES: IncidentStatus[] = ["investigating", "identified", "monitoring", "resolved"]

export function IncidentCardExample() {
  const [tick, setTick] = React.useState(0)
  const [manual, setManual] = React.useState<number | null>(null)
  const loop = useLivingLoop(() => setTick((value) => value + 1))
  const phase = manual ?? tick % STATUSES.length

  return (
    <div className="grid w-full max-w-md gap-3" {...loop.pauseProps}>
      <IncidentCard
        title="Elevated 5xx on checkout API"
        severity="sev2"
        status={STATUSES[phase]}
        startedAt="08:42"
        duration={`${24 + phase * 7}m`}
        summary="Error budget burning at 3× the alert threshold. Payments unaffected so far."
        responders={[
          { id: "ana", name: "Ana Ruiz", initials: "AR", role: "Incident lead" },
          { id: "sam", name: "Sam Okafor", initials: "SO" },
          { id: "lee", name: "Lee Park", initials: "LP" },
        ]}
      />
      <button
        type="button"
        onClick={() => {
          loop.engage()
          setManual((phase + 1) % STATUSES.length)
        }}
        className="inline-flex min-h-11 w-fit items-center rounded-lg border border-border/35 bg-background px-3 text-sm font-normal text-foreground transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none sm:min-h-8"
      >
        Advance incident status
      </button>
      <IncidentCard
        title="Search latency spike"
        severity="sev3"
        status="resolved"
        startedAt="06:10"
        duration="18m"
        summary="Replica caught up; latency back under 200 ms."
        responders={[{ id: "mia", name: "Mia Chen", initials: "MC" }]}
      />
    </div>
  )
}

export default IncidentCardExample
