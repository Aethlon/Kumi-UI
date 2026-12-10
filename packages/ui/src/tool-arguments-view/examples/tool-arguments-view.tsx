import * as React from "react"

import { ToolArgumentsView } from "@kumi/ui/tool-arguments-view"

/* Living demo: one calm state change every 2.6s, paused on hover/focus and
   handed over for good once the user interacts. Off under reduced motion. */
function useLivingDemo(tick: () => void, delay = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const reduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  React.useEffect(() => {
    if (reduced || paused || handedOver) return
    const timer = window.setInterval(() => tickRef.current(), delay)
    return () => window.clearInterval(timer)
  }, [delay, handedOver, paused, reduced])
  return {
    status: handedOver ? "handed-over" : reduced ? "reduced" : paused ? "paused" : "on",
    handOver: () => setHandedOver(true),
    pauseProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

const BASE = {
  relay: "RELAY-0420",
  window: "15m",
  limit: 250,
}

const EXTRA = {
  include_archived: false,
  region: "eu-central",
  trace: true,
}

export function ToolArgumentsViewExample() {
  const [expandedArgs, setExpandedArgs] = React.useState(false)
  const living = useLivingDemo(() => setExpandedArgs((value) => !value))
  const args = expandedArgs ? { ...BASE, ...EXTRA } : BASE

  return (
    <div
      data-autoplay={living.status}
      onPointerDownCapture={living.handOver}
      {...living.pauseProps}
      className="grid w-full max-w-md gap-3"
    >
      <ToolArgumentsView args={args} />
      <ToolArgumentsView args={{}} />
    </div>
  )
}

export default ToolArgumentsViewExample
