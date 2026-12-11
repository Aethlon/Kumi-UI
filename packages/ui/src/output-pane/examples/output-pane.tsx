import * as React from "react"

import { OutputPane, type OutputPaneLine } from "@kumi/ui/output-pane"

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

const INITIAL: OutputPaneLine[] = [
  { id: "seed-0", text: "$ npm run build", tone: "muted" },
  { id: "seed-1", text: "compiled 128 modules in 1.2s", tone: "success" },
  { id: "seed-2", text: "warning: large chunk (312 kB)", tone: "default" },
]

const SCRIPT: OutputPaneLine[] = [
  { text: "still building… step 1", tone: "default" },
  { text: "still building… step 2", tone: "default" },
  { text: "chunk gzip 98 kB under budget", tone: "success" },
  { text: "warning: sourcemaps omitted in production", tone: "muted" },
]

export default function OutputPaneExample() {
  const [lines, setLines] = React.useState<OutputPaneLine[]>(INITIAL)
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    const next = SCRIPT[stepRef.current % SCRIPT.length]
    const suffix = stepRef.current
    stepRef.current += 1
    if (!next) return
    setLines((prev) => [...prev.slice(-11), { ...next, id: `step-${suffix}` }])
  })

  return (
    <div {...loop} className="w-full max-w-xl">
      <OutputPane title="stdout" lines={lines} onClear={() => setLines([])} />
    </div>
  )
}
