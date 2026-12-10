import * as React from "react"

import { Button } from "@kumi/ui/button"
import { StreamingTable } from "@kumi/ui/streaming-table"
import type { StreamingTableColumn } from "@kumi/ui/streaming-table"

const COLUMNS: StreamingTableColumn[] = [
  { key: "name", label: "Candidate" },
  { key: "status", label: "Status" },
  { key: "score", label: "Score", align: "right" },
]

const POOL: Record<string, React.ReactNode>[] = [
  { name: "Alpha", status: "Done", score: 12 },
  { name: "Beta", status: "Done", score: 9 },
  { name: "Gamma", status: "Running", score: 7 },
  { name: "Delta", status: "Running", score: 4 },
  { name: "Epsilon", status: "Queued", score: 0 },
]

export function StreamingTableExample() {
  const [count, setCount] = React.useState(2)
  const streaming = count < POOL.length

  React.useEffect(() => {
    if (!streaming) return
    const timer = window.setInterval(() => {
      setCount((value) => Math.min(POOL.length, value + 1))
    }, 900)
    return () => window.clearInterval(timer)
  }, [streaming])

  return (
    <div className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3">
      <StreamingTable columns={COLUMNS} rows={POOL.slice(0, count)} streaming={streaming} caption="Candidates" />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant="secondary"
          disabled={!streaming}
          onClick={() => setCount((value) => Math.min(POOL.length, value + 1))}
        >
          Add a row
        </Button>
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {count} rows{streaming ? " · streaming" : " · complete"}
        </span>
      </div>
    </div>
  )
}

export default StreamingTableExample
