import * as React from "react"

import { LogStream, type LogStreamLine } from "@kumi/ui/log-stream"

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

const SCRIPT: Omit<LogStreamLine, "id">[] = [
  { time: "08:42:01", level: "info", text: "worker-3 connected to queue" },
  { time: "08:42:02", level: "debug", text: "heartbeat ack in 3ms" },
  { time: "08:42:04", level: "success", text: "job #A013F finished in 412ms" },
  { time: "08:42:06", level: "warn", text: "retrying request to api after timeout" },
  { time: "08:42:09", level: "info", text: "cache warmup finished in 84ms" },
  { time: "08:42:11", level: "error", text: "upstream returned 503 for /feed" },
]

const SEED: LogStreamLine[] = SCRIPT.slice(0, 3).map((line, index) => ({ ...line, id: `seed-${index}` }))

export default function LogStreamExample() {
  const [lines, setLines] = React.useState<LogStreamLine[]>(SEED)
  const [paused, setPaused] = React.useState(false)
  const pausedRef = React.useRef(false)
  const indexRef = React.useRef(SEED.length)

  React.useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  const loop = useLivingLoop(() => {
    if (pausedRef.current) return
    const next = SCRIPT[indexRef.current % SCRIPT.length]
    const suffix = indexRef.current
    indexRef.current += 1
    if (!next) return
    setLines((prev) => [...prev.slice(-11), { ...next, id: "line-" + suffix }])
  })

  return (
    <div {...loop} className="w-full">
      <LogStream
        lines={lines}
        paused={paused}
        onPausedChange={setPaused}
        onClear={() => setLines([])}
      />
    </div>
  )
}
