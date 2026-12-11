import * as React from "react"

import { ForwardLink } from "@kumi/ui/forward-link"

const STAGES = ["", "MOVED FORWARD IN HISTORY", "AT THE FRONT OF THE STACK"] as const

/* Living preview: a calm autoplay that cycles the forward-navigation readout
   through its states. It pauses on hover/focus, hands over permanently on the
   first user interaction, and stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

function ForwardLinkExample() {
  const [step, setStep] = React.useState(0)
  const loop = useLivingLoop(() => setStep((value) => (value + 1) % STAGES.length))
  const message = STAGES[step]

  return (
    <div {...loop} className="flex flex-col items-start gap-4">
      <ForwardLink onClick={() => setStep(1)} />
      <div className="flex items-center gap-4">
        <ForwardLink href="#/next-step">Next step</ForwardLink>
        <ForwardLink disabled>Unavailable</ForwardLink>
      </div>
      <p role="status" className="min-h-4 font-dotmatrix text-xs text-muted-foreground">
        {message}
      </p>
    </div>
  )
}

export default ForwardLinkExample
export { ForwardLinkExample }
