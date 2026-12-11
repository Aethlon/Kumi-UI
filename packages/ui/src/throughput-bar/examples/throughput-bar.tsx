import * as React from "react"

import { ThroughputBar } from "@kumi/ui/throughput-bar"

const STAGES = [
  { value: 1240, delta: 8 },
  { value: 1620, delta: 12 },
  { value: 1780, delta: -3 },
  { value: 940, delta: 5 },
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Living preview: a calm autoplay cycles the rate through its fill tones.
   It pauses on hover/focus, hands over permanently on the first interaction,
   and stays static under prefers-reduced-motion. */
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

export function ThroughputBarExample() {
  const [index, setIndex] = React.useState(0)
  const { loopProps } = useLivingLoop(() => setIndex((current) => (current + 1) % STAGES.length))
  const stage = STAGES[index]

  return (
    <div {...loopProps} className="grid w-full max-w-md gap-4">
      <ThroughputBar label="Requests" value={stage.value} max={2000} delta={stage.delta} />
      <ThroughputBar label="Events" value={1750} max={2000} unit="events/s" delta={-3} />
    </div>
  )
}

export default ThroughputBarExample
