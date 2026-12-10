import * as React from "react"

import { Button } from "@kumi/ui/button"
import { AgentIdentity, type AgentIdentityStatus } from "@kumi/ui/agent-identity"

const CYCLE: AgentIdentityStatus[] = ["running", "online", "idle", "complete", "error"]

/* Calm autoplay: advance the primary state every 2.6s, pause on hover/focus,
   hand over permanently on interaction, and stay static under reduced motion. */
function useCalmLoop(steps: number, intervalMs = 2600) {
  const [tick, setTick] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [held, setHeld] = React.useState(false)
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
    if (held || paused || reduced || steps < 2) return
    const timer = window.setInterval(() => setTick((value) => (value + 1) % steps), intervalMs)
    return () => window.clearInterval(timer)
  }, [held, paused, reduced, steps, intervalMs])

  return {
    tick,
    reduced,
    holdProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDownCapture: () => setHeld(true),
      onKeyDownCapture: () => setHeld(true),
    },
  }
}

export default function AgentIdentityExample() {
  const { tick, reduced, holdProps } = useCalmLoop(CYCLE.length)
  const [picked, setPicked] = React.useState<number | null>(null)
  const index = picked ?? (reduced ? 0 : tick % CYCLE.length)
  const status = CYCLE[index]

  return (
    <div className="flex w-full max-w-md flex-col gap-3" {...holdProps}>
      <AgentIdentity
        name="Atlas"
        role="Indexer"
        model="ATLAS-2"
        code="#A013F"
        status={status}
        variant="default"
        aria-label={`Atlas, status ${status}`}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          className="min-h-9 sm:min-h-7"
          onClick={() => setPicked((index + 1) % CYCLE.length)}
        >
          Cycle status
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
          Status / {status}
        </span>
      </div>
    </div>
  )
}
