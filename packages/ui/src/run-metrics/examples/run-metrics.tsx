import * as React from "react"

import { Button } from "@kumi/ui/button"
import { RunMetrics } from "@kumi/ui/run-metrics"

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

const SEED = { steps: 12, tokens: 48210 }

export default function RunMetricsDemo() {
  const [sample, setSample] = React.useState(SEED)
  const { autoplay, interactionProps } = useLivingLoop(() => {
    setSample((current) =>
      current.steps >= 16
        ? SEED
        : { steps: current.steps + 1, tokens: current.tokens + 1840 },
    )
  })

  return (
    <div
      data-autoplay={autoplay}
      className="flex w-full min-w-0 flex-col gap-3"
      {...interactionProps}
    >
      <RunMetrics
        steps={sample.steps}
        tokens={sample.tokens}
        cost={`$${((sample.steps * 0.42) / 100).toFixed(2)}`}
        duration="01:48"
        subtitle="RUN-0420"
      />
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          size="sm"
          variant="secondary"
          onClick={() =>
            setSample((current) => ({
              steps: current.steps + 1,
              tokens: current.tokens + 1840,
            }))
          }
        >
          Simulate step
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setSample(SEED)}>
          Reset
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          STEPS / {sample.steps}
        </p>
      </div>
    </div>
  )
}
