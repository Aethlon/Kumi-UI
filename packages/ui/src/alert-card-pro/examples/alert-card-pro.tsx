import * as React from "react"

import { AlertCardPro } from "@kumi/ui/alert-card-pro"

const PHASES: Array<Record<string, boolean>> = [
  {},
  { checkout: true },
  { checkout: true, disk: true },
]
const INTERVAL = 2800

/* Living example: acknowledgements arrive one at a time, then the board
   resets. Hover/focus pauses, any click hands over for good, reduced motion
   keeps the first frame. */
function useLivingCycle(length: number, interval = INTERVAL) {
  const [phase, setPhase] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [held, setHeld] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || held || reduced) return undefined
    const id = window.setInterval(() => setPhase((value) => (value + 1) % length), interval)
    return () => window.clearInterval(id)
  }, [paused, held, reduced, length, interval])

  const rootProps: React.HTMLAttributes<HTMLDivElement> & Record<`data-${string}`, string | number> = {
    "data-living-example": "",
    "data-phase": phase,
    "data-loop": held ? "held" : reduced ? "reduced" : paused ? "paused" : "playing",
    onPointerEnter: () => setPaused(true),
    onPointerLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: (event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDown: () => setHeld(true),
    onKeyDown: (event) => {
      if (["Enter", " ", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) {
        setHeld(true)
      }
    },
  }

  return { phase, held, rootProps }
}

export default function AlertCardProExample() {
  const { phase, held, rootProps } = useLivingCycle(PHASES.length)
  const [manual, setManual] = React.useState<Record<string, boolean> | null>(null)
  const acked = manual ?? PHASES[phase]

  function ack(id: string) {
    setManual({ ...acked, [id]: true })
  }

  function reset() {
    setManual({})
  }

  return (
    <div className="grid w-full max-w-md gap-3" {...rootProps}>
      <AlertCardPro
        title="Checkout latency above threshold"
        message="p95 latency is 840 ms for the last 10 minutes (threshold 500 ms)."
        level="warning"
        source="checkout-api"
        firedAt="08:42"
        acknowledged={Boolean(acked.checkout)}
        acknowledgedBy="you"
        acknowledgedAt={acked.checkout ? "08:44" : undefined}
        onAcknowledge={() => ack("checkout")}
      />
      <AlertCardPro
        title="Disk usage above 90%"
        message="worker-3 will stop accepting jobs in about 20 minutes."
        level="critical"
        source="worker-3"
        firedAt="08:39"
        acknowledged={Boolean(acked.disk)}
        acknowledgedBy="you"
        acknowledgedAt={acked.disk ? "08:45" : undefined}
        onAcknowledge={() => ack("disk")}
      />
      <button
        type="button"
        onClick={reset}
        className="inline-flex min-h-11 w-fit items-center rounded-lg border border-border/35 bg-background px-2.5 text-sm font-normal text-foreground transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:min-h-8"
      >
        {held ? "Reset acknowledgements" : "Take over and reset"}
      </button>
    </div>
  )
}
