import * as React from "react"

import { Button } from "@kumi/ui/button"

import { BatchProgress, type BatchProgressItem } from "@kumi/ui/batch-progress"

const INITIAL_ITEMS: BatchProgressItem[] = [
  { id: "asking", label: "Asking engines", current: 18, total: 48, status: "running", meta: "ChatGPT, Claude" },
  { id: "daily", label: "Daily run", current: 48, total: 48, status: "done", elapsed: "4 min" },
  { id: "claims", label: "Checking claims", current: 30, total: 48, status: "failed" },
  { id: "weekly", label: "Weekly report", current: 12, total: 48, status: "idle" },
]

function BatchProgressExample() {
  const [items, setItems] = React.useState(INITIAL_ITEMS)

  function advance() {
    setItems((current) =>
      current.map((item) => {
        if (item.status !== "running") return item
        const next = Math.min(item.total, item.current + 3)
        return next >= item.total
          ? { ...item, current: next, status: "done" as const, elapsed: "1 min", meta: undefined }
          : { ...item, current: next }
      }),
    )
  }

  const running = items.some((item) => item.status === "running")

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <BatchProgress items={items} />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" onClick={advance} disabled={!running} className="min-h-11 sm:min-h-9">
          Advance running batch
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setItems(INITIAL_ITEMS)}
          className="min-h-11 sm:min-h-9"
        >
          Reset
        </Button>
      </div>
    </div>
  )
}

export default BatchProgressExample
