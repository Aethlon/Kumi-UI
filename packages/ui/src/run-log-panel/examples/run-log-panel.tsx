import * as React from "react"

import { Button } from "@kumi/ui/button"
import { RunLogPanel, type RunLogLine } from "@kumi/ui/run-log-panel"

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

export default function RunLogPanelDemo() {
  const [lines, setLines] = React.useState<RunLogLine[]>(SEED)
  const [count, setCount] = React.useState(0)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <RunLogPanel lines={lines} subtitle="RUN-0420" />
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          size="sm"
          variant="secondary"
          disabled={count >= NEXT.length}
          onClick={() => {
            const next = NEXT[count]
            if (!next) return
            setLines((rows) => [...rows, next])
            setCount((n) => n + 1)
          }}
        >
          Append line
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          LINES / {lines.length}
        </p>
      </div>
    </div>
  )
}
