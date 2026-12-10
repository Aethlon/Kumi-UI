import * as React from "react"

import { Button } from "@kumi/ui/button"
import { RateLimitPanel } from "@kumi/ui/rate-limit-panel"

const LEVELS = [42, 51, 60]

/* Living example: a calm deterministic loop of the primary state change.
   Pauses on hover/focus, hands over permanently on interaction, and never
   runs under prefers-reduced-motion (the static phase renders instead). */
function useLivingLoop(tick: (() => void) | null, intervalMs = 2600) {
  const [held, setHeld] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  React.useEffect(() => {
    if (!tick || held || handedOver || reducedMotion) return
    const id = window.setInterval(tick, intervalMs)
    return () => window.clearInterval(id)
  }, [tick, held, handedOver, reducedMotion, intervalMs])

  return {
    loopProps: {
      onMouseEnter: () => setHeld(true),
      onMouseLeave: () => setHeld(false),
      onFocusCapture: () => setHeld(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeld(false)
      },
      onPointerDown: () => setHandedOver(true),
      onKeyDown: () => setHandedOver(true),
    },
  }
}

export function RateLimitPanelExample() {
  const [level, setLevel] = React.useState(0)
  const used = LEVELS[level] ?? LEVELS[0]
  const tick = React.useCallback(
    () => setLevel((current) => (current + 1) % LEVELS.length),
    [],
  )
  const { loopProps } = useLivingLoop(tick)

  return (
    <div className="grid w-full max-w-md gap-3" {...loopProps}>
      <RateLimitPanel
        limits={[
          { id: "rpm", label: "Requests / min", used, limit: 60, unit: "req", resetSeconds: 38, windowLabel: "1m window" },
          { id: "tpm", label: "Tokens / min", used: used * 1800, limit: 100_000, unit: "tok", resetSeconds: 38, windowLabel: "1m window" },
        ]}
      />
      <div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setLevel((current) => (current + 1) % LEVELS.length)}
        >
          Simulate burst
        </Button>
      </div>
    </div>
  )
}

export default RateLimitPanelExample
