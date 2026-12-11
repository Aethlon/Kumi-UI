import * as React from "react"

import { LogTable, type LogEntry, type LogLevel } from "@kumi/ui/log-table"

const ENTRIES: LogEntry[] = [
  { id: "l1", time: "10:01:04.812", level: "info", source: "relay/m2", message: "Zone profile loaded (8 zones, soak 142s)." },
  { id: "l2", time: "10:01:05.104", level: "debug", source: "relay/m2", message: "Thermocouple sampling at 4 Hz." },
  { id: "l3", time: "10:02:41.557", level: "warn", source: "conveyor", message: "Belt speed drift +2.3% against profile." },
  { id: "l4", time: "10:03:02.090", level: "error", source: "press/9", message: "Die temperature below threshold; cycle held." },
  { id: "l5", time: "10:03:19.664", level: "info", source: "press/9", message: "Die recovered to 181.4 °C; cycle resumed." },
]

const LEVELS: (LogLevel | "all")[] = ["all", "warn", "error"]

/* Living preview: cycles the level filter every 2.6s. Pauses on hover/focus,
   hands over permanently on first interaction, static under reduced motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    engaged,
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export function LogTableExample() {
  const [level, setLevel] = React.useState<LogLevel | "all">("all")
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % LEVELS.length
    setLevel(LEVELS[indexRef.current])
  })
  const visible =
    level === "all" ? ENTRIES
    : level === "warn" ? ENTRIES.filter((entry) => entry.level === "warn" || entry.level === "error")
    : ENTRIES.filter((entry) => entry.level === "error")
  return (
    <div {...loop.loopProps} className="flex w-full max-w-full flex-col gap-3">
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {level === "all" ? "ALL LEVELS" : level === "warn" ? "WARN + ABOVE" : "ERRORS ONLY"} · {visible.length} ENTRIES
      </p>
      <LogTable entries={visible} caption="Line 4 · relay output" emptyMessage="No entries at this level." />
    </div>
  )
}

export default LogTableExample
