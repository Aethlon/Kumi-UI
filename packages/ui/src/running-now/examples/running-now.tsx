import * as React from "react"

import { RunningNow } from "@kumi/ui/running-now"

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

export default function RunningNowDemo() {
  const demoRef = React.useRef<HTMLDivElement>(null)
  const { autoplay, interactionProps } = useLivingLoop(() => {
    const root = demoRef.current
    if (!root) return
    const target =
      root.querySelector<HTMLButtonElement>('button[aria-label^="Pause "]') ??
      root.querySelector<HTMLButtonElement>('button[aria-label^="Resume "]')
    target?.click()
  })

  return (
    <div ref={demoRef} data-autoplay={autoplay} {...interactionProps}>
      <RunningNow
        tasks={[
          { id: "r1", agent: "Patcher", step: "Waiting on prod migration approval", doneSteps: 3, totalSteps: 4, waitingOnUser: true },
          { id: "r2", agent: "Scout", step: "Indexing 124 eu-west span files", doneSteps: 2, totalSteps: 5 },
          { id: "r3", agent: "Auditor", step: "Scanning PR #418 CSP headers", doneSteps: 1, totalSteps: 3, paused: true },
        ]}
      />
    </div>
  )
}
