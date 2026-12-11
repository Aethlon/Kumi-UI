import * as React from "react"

import { LogViewerPro, type LogViewerProLevel, type LogViewerProLine } from "@kumi/ui/log-viewer-pro"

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

const LINES: LogViewerProLine[] = [
  { id: "1", time: "08:42:01", level: "info", text: "worker-3 connected to queue" },
  { id: "2", time: "08:42:03", level: "warn", text: "retrying request to api after timeout (attempt 2 of 5)" },
  { id: "3", time: "08:42:04", level: "success", text: "job #A013F finished in 412ms" },
  { id: "4", time: "08:42:06", level: "error", text: "retry budget exhausted for worker-3 — dropping job #A0140" },
  { id: "5", time: "08:42:09", level: "debug", text: "heartbeat ack in 3ms; queue depth 0; cache hit ratio 0.98" },
  { id: "6", time: "08:42:12", level: "info", text: "deploy hook fired for build 1.4.2 with a very long payload line that only stays readable when word wrap is switched on in the viewer above" },
]

const SUBSETS: LogViewerProLevel[][] = [
  ["info", "warn", "error"],
  ["warn", "error"],
  ["debug", "info", "success", "warn", "error"],
  ["info", "success", "warn", "error"],
]

export default function LogViewerProExample() {
  const [levels, setLevels] = React.useState<LogViewerProLevel[]>(["debug", "info", "success", "warn", "error"])
  const stepRef = React.useRef(SUBSETS.length - 1)
  const loop = useLivingLoop(() => {
    stepRef.current = (stepRef.current + 1) % SUBSETS.length
    setLevels(SUBSETS[stepRef.current] ?? SUBSETS[0])
  })

  return (
    <div {...loop} className="w-full">
      <LogViewerPro lines={LINES} levels={levels} onLevelsChange={setLevels} />
    </div>
  )
}
