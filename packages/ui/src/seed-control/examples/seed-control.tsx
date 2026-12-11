import * as React from "react"

import { SeedControl } from "@kumi/ui/seed-control"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  locked: boolean
  disabled: boolean
}

/* Living preview: deterministic 2.6s autoplay of the primary state change.
   Pauses on hover/focus, hands over permanently on first interaction,
   static under prefers-reduced-motion. Timers cleaned up on unmount. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const STAGES = [
  { seed: 42107, locked: false },
  { seed: 90210, locked: false },
  { seed: 90210, locked: true },
  { seed: 777, locked: false },
] as const

function SeedControlExample() {
  const v = useDemoValues<Values>("seed-control")
  const [, setStage] = React.useState(0)
  const [seed, setSeed] = React.useState(42107)
  const [locked, setLocked] = React.useState(false)
  const loop = useLivingLoop(() => {
    setStage((value) => {
      const nextStage = STAGES[(value + 1) % STAGES.length] ?? STAGES[0]
      setSeed(nextStage.seed)
      setLocked(nextStage.locked)
      return (value + 1) % STAGES.length
    })
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-sm min-w-0 flex-col gap-3">
      <SeedControl
        value={seed}
        locked={locked}
        disabled={v.disabled}
        onValueChange={setSeed}
        onLockedChange={setLocked}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        SEED {seed} · {locked ? "LOCKED" : "FREE"}
      </p>
    </div>
  )
}

export { SeedControlExample }
export default SeedControlExample
