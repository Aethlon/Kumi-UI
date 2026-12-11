import * as React from "react"

import { UsageBar } from "@kumi/ui/usage-bar"

const STAGES = [640, 760, 920, 1000]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Living preview: a calm autoplay walks usage up through its tone bands into
   the limit. It pauses on hover/focus, hands over permanently on the first
   interaction, and stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step

  React.useEffect(() => {
    if (paused || handedOver || prefersReducedMotion()) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, intervalMs])

  const loopProps = {
    "data-autoplay": handedOver ? "handed-over" : paused ? "paused" : prefersReducedMotion() ? "static" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: (event: React.FocusEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDownCapture: () => setHandedOver(true),
  }
  return { loopProps, handOver: () => setHandedOver(true) }
}

export function UsageBarExample() {
  const [index, setIndex] = React.useState(0)
  const { loopProps } = useLivingLoop(() => setIndex((current) => (current + 1) % STAGES.length))

  return (
    <div {...loopProps} className="grid w-full max-w-md gap-4">
      <UsageBar label="API requests" value={STAGES[index]} max={1000} unit="requests" />
      <UsageBar label="Seats" value={24} max={25} unit="seats" caption="One seat left this period." />
    </div>
  )
}

export default UsageBarExample
