import * as React from "react"

import { Button } from "@kumi/ui/button"
import { RunProgress } from "@kumi/ui/run-progress"

/** Calm autoplay: pauses on hover/focus, hands over permanently on interaction. */
function useLivingLoop(tick: () => void, intervalMs = 2600) {
  const [reduceMotion] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const autoplay = !reduceMotion && !paused && !engaged
  const tickRef = React.useRef(tick)

  React.useEffect(() => {
    tickRef.current = tick
  }, [tick])

  React.useEffect(() => {
    if (!autoplay) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [autoplay, intervalMs])

  return {
    autoplay,
    interactionProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: () => setEngaged(true),
      onKeyDown: () => setEngaged(true),
    },
  }
}

const PHASES = [
  { label: "Plan", state: "done" as const },
  { label: "Retrieve sources", state: "active" as const },
  { label: "Draft answer", state: "pending" as const },
  { label: "Verify citations", state: "pending" as const },
]

export default function RunProgressDemo() {
  const [value, setValue] = React.useState(35)
  const { autoplay, interactionProps } = useLivingLoop(() => {
    setValue((current) => (current >= 100 ? 0 : Math.min(100, current + 15)))
  })

  return (
    <div
      data-autoplay={autoplay}
      className="flex w-full min-w-0 flex-col gap-3"
      {...interactionProps}
    >
      <RunProgress
        value={value}
        phase={value >= 100 ? "Complete" : "Retrieving sources"}
        stepsDone={Math.round((value / 100) * 12)}
        stepsTotal={12}
        etaLabel={value >= 100 ? "DONE" : "~2 MIN LEFT"}
        phases={PHASES}
      />
      <div className="flex flex-wrap items-center gap-1.5">
        <Button size="sm" variant="secondary" disabled={value >= 100} onClick={() => setValue((v) => Math.min(100, v + 15))}>
          Advance 15%
        </Button>
        <Button size="sm" variant="ghost" disabled={value === 0} onClick={() => setValue(0)}>
          Reset
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          VALUE / {value}%
        </p>
      </div>
    </div>
  )
}
