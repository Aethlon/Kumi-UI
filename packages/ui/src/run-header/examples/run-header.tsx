import * as React from "react"

import { RunHeader } from "@kumi/ui/run-header"
import type { WorkerStatusValue } from "@kumi/ui/run-header"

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

const STATUS_CYCLE: WorkerStatusValue[] = ["running", "waiting", "done"]

export default function RunHeaderExample() {
  const [paused, setPaused] = React.useState(false)
  const [attempts, setAttempts] = React.useState(1)
  const [cancelled, setCancelled] = React.useState(false)
  const [cycle, setCycle] = React.useState(0)
  const { autoplay, interactionProps } = useLivingLoop(() =>
    setCycle((current) => (current + 1) % STATUS_CYCLE.length),
  )
  const status: WorkerStatusValue = cancelled ? "failed" : STATUS_CYCLE[cycle] ?? "running"

  return (
    <div
      data-autoplay={autoplay}
      className="flex w-full max-w-md flex-col gap-3"
      {...interactionProps}
    >
      <RunHeader
        title="Theme toggles wiring"
        runId="#4821"
        status={status}
        statusLabel={cancelled ? "Cancelled" : undefined}
        subtitle="triggered by Ava"
        meta={`started 08:42 · attempt ${attempts}`}
        paused={paused}
        onPausedChange={setPaused}
        onRetry={() => {
          setAttempts((value) => value + 1)
          setCancelled(false)
          setPaused(false)
        }}
        onCancel={() => setCancelled(true)}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {cancelled ? "Run cancelled" : paused ? "Run paused" : `Attempt ${attempts}`}
      </p>
    </div>
  )
}
