import * as React from "react"

import { ExecutionControls } from "@kumi/ui/execution-controls"

const LOOP_MS = 2600

/* Calm autoplay: cycles state every ~2.6s, pauses on hover/focus, hands over
   permanently on interaction, and never runs under reduced motion. */
function useLivingLoop(tick: () => void) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  React.useEffect(() => {
    tickRef.current = tick
  })
  React.useEffect(() => {
    if (paused || handedOver) return
    const media =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null
    if (media?.matches) return
    const timer = window.setInterval(() => tickRef.current(), LOOP_MS)
    return () => window.clearInterval(timer)
  }, [paused, handedOver])
  return {
    handOver: () => setHandedOver(true),
    loopProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export default function ExecutionControlsDemo() {
  const [cycle, setCycle] = React.useState(0)
  const { handOver, loopProps } = useLivingLoop(() => {
    setCycle((current) => current + 1)
  })

  return (
    <div
      className="flex w-full flex-col gap-3"
      {...loopProps}
      onClickCapture={handOver}
    >
      <ExecutionControls
        key={cycle}
        initialState={cycle % 2 === 0 ? "running" : "paused"}
        onPause={() => undefined}
        onResume={() => undefined}
        onCancel={() => undefined}
        onRetry={() => undefined}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {cycle % 2 === 0 ? "Running · pause or cancel to take over" : "Paused · resume or cancel to take over"}
      </p>
    </div>
  )
}
