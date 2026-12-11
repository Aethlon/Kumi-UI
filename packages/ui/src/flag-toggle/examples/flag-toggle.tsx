import * as React from "react"

import { FlagToggle } from "@kumi/ui/flag-toggle"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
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
    if (paused || engaged || reduced) return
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
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

function FlagToggleExample() {
  const [on, setOn] = React.useState(false)
  const onRef = React.useRef(false)

  const loop = useLivingLoop(() => {
    onRef.current = !onRef.current
    setOn(onRef.current)
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <FlagToggle
        label="New checkout flow"
        flagKey="flags/checkout.v2"
        description="Two-step payment for returning users"
        environment="production"
        checked={on}
        onCheckedChange={(next) => {
          loop.handOver()
          onRef.current = next
          setOn(next)
        }}
      />
      <FlagToggle
        label="Beta search ranking"
        flagKey="flags/search.beta"
        description="Locked by the growth team"
        environment="staging"
        defaultChecked
        disabled
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        CHECKOUT.V2 / {on ? "ON" : "OFF"}
      </p>
    </div>
  )
}

export { FlagToggleExample }
export default FlagToggleExample
