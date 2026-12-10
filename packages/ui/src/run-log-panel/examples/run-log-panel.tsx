import * as React from "react"

import { Button } from "@kumi/ui/button"
import { RunLogPanel, type RunLogLine } from "@kumi/ui/run-log-panel"

/** Calm autoplay: pauses on hover/focus, hands over permanently on interaction. */
function useLivingLoop(tick: () => void, intervalMs = 2600) {
  const [reduceMotion] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const autoplay = !reduceMotion && !paused && !engaged
  const tickRef = React.useRef(tick)

  React.useEffect(() => {
    tickRef.current = tick
  }, [tick])

  React.useEffect(() => {
    if (!autoplay) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [autoplay, intervalMs])

  return {
    autoplay,
    interactionProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: () => setEngaged(true),
      onKeyDown: () => setEngaged(true),
    },
  }
}

const SEED: RunLogLine[] = [
  { time: "08:42:01", level: "info", message: "Run started, plan with 4 phases", source: "CORE" },
  { time: "08:42:04", level: "success", message: "Retrieved 18 sources", source: "SEARCH" },
  { time: "08:42:09", level: "warn", message: "One source slow (2.4s)", source: "SEARCH" },
  { time: "08:42:12", level: "debug", message: "Chunk embeddings cached", source: "INDEX" },
  { time: "08:42:17", level: "info", message: "Drafting answer, step 7 of 12", source: "CORE" },
]

const NEXT: RunLogLine[] = [
  { time: "08:42:21", level: "error", message: "Citation check failed for claim 3", source: "VERIFY" },
  { time: "08:42:26", level: "success", message: "Retry verified all citations", source: "VERIFY" },
]

interface LogState {
  lines: RunLogLine[]
  count: number
}

function appendLine(current: LogState): LogState {
  const next = NEXT[current.count]
  if (!next) return current
  return { lines: [...current.lines, next], count: current.count + 1 }
}

export default function RunLogPanelDemo() {
  const [log, setLog] = React.useState<LogState>({ lines: SEED, count: 0 })
  const { autoplay, interactionProps } = useLivingLoop(() => {
    setLog((current) =>
      current.count >= NEXT.length ? { lines: SEED, count: 0 } : appendLine(current),
    )
  })

  return (
    <div
      data-autoplay={autoplay}
      className="flex w-full min-w-0 flex-col gap-3"
      {...interactionProps}
    >
      <RunLogPanel lines={log.lines} subtitle="RUN-0420" />
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          size="sm"
          variant="secondary"
          disabled={log.count >= NEXT.length}
          onClick={() => setLog((current) => appendLine(current))}
        >
          Append line
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          LINES / {log.lines.length}
        </p>
      </div>
    </div>
  )
}
