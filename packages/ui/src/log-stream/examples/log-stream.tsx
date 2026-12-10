import * as React from "react"

import { LogStream, type LogStreamLine } from "@kumi/ui/log-stream"

const SCRIPT: Omit<LogStreamLine, "id">[] = [
  { time: "08:42:01", level: "info", text: "worker-3 connected to queue" },
  { time: "08:42:02", level: "debug", text: "heartbeat ack in 3ms" },
  { time: "08:42:04", level: "success", text: "job #A013F finished in 412ms" },
  { time: "08:42:06", level: "warn", text: "retrying request to api after timeout" },
  { time: "08:42:09", level: "info", text: "cache warmup finished in 84ms" },
  { time: "08:42:11", level: "error", text: "upstream returned 503 for /feed" },
]

export default function LogStreamExample() {
  const [lines, setLines] = React.useState<LogStreamLine[]>([])
  const [paused, setPaused] = React.useState(false)
  const pausedRef = React.useRef(false)
  const indexRef = React.useRef(0)

  React.useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  React.useEffect(() => {
    const timer = window.setInterval(() => {
      if (pausedRef.current) return
      const next = SCRIPT[indexRef.current % SCRIPT.length]
      const suffix = indexRef.current
      indexRef.current += 1
      if (!next) return
      setLines((prev) => [...prev.slice(-11), { ...next, id: "line-" + suffix }])
    }, 1200)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <LogStream
      lines={lines}
      paused={paused}
      onPausedChange={setPaused}
      onClear={() => setLines([])}
    />
  )
}
