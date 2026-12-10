import * as React from "react"

import { RunWindow } from "@kumi/ui/run-window"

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

export default function RunWindowDemo() {
  const demoRef = React.useRef<HTMLDivElement>(null)
  const direction = React.useRef<"later" | "earlier">("later")
  const { autoplay, interactionProps } = useLivingLoop(() => {
    const root = demoRef.current
    if (!root) return
    const target =
      direction.current === "later"
        ? root.querySelector<HTMLButtonElement>('button[aria-label="Shift window later"]')
        : root.querySelector<HTMLButtonElement>('button[aria-label="Shift window earlier"]')
    if (target && !target.disabled) {
      target.click()
    } else {
      direction.current = direction.current === "later" ? "earlier" : "later"
    }
  })

  return (
    <div ref={demoRef} data-autoplay={autoplay} {...interactionProps}>
      <RunWindow agent="Index compact worker" defaultStartHour={3} defaultEndHour={9} nowHour={5.5} />
    </div>
  )
}
