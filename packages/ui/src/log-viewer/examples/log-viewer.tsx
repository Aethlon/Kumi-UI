import * as React from "react"

import { LogViewer } from "@kumi/ui/log-viewer"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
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
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

const LINES = [
  { time: "08:41:32", level: "info" as const, text: "agent run #2048 dispatched" },
  { time: "08:41:40", level: "debug" as const, text: "vector store query latency 41ms" },
  { time: "08:41:43", level: "warn" as const, text: "RELAY-B77C heartbeat missed (1/2)" },
  { time: "08:42:01", level: "error" as const, text: "fetch_telemetry timeout after 2000ms" },
]

export default function LogViewerDemo() {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    const options = rootRef.current?.querySelectorAll<HTMLButtonElement>('[data-slot="segmented-control"] button') ?? []
    if (options.length === 0) return
    stepRef.current = (stepRef.current + 1) % options.length
    options[stepRef.current]?.click()
  })

  return (
    <div ref={rootRef} {...loop} className="w-full">
      <LogViewer lines={LINES} />
    </div>
  )
}
