import * as React from "react"

import { Button } from "@kumi/ui/button"
import { RunList } from "@kumi/ui/run-list"
import type { RunListItem } from "@kumi/ui/run-list"

const INITIAL_RUNS: RunListItem[] = [
  { id: "r4821", title: "Theme toggles wiring", status: "running", startedAt: "08:42", duration: "03:12", tokens: 18420 },
  { id: "r4820", title: "Call graph scan", status: "done", startedAt: "08:31", duration: "01:47", tokens: 9210 },
  { id: "r4819", title: "Preview deploy", status: "failed", startedAt: "08:19", duration: "00:58", tokens: 4305, meta: "staging" },
  { id: "r4818", title: "Docs sweep", status: "done", startedAt: "07:58", duration: "02:26", tokens: 12044 },
]

export default function RunListExample() {
  const [runs, setRuns] = React.useState(INITIAL_RUNS)
  const [selectedId, setSelectedId] = React.useState("r4821")
  const selected = runs.find((run) => run.id === selectedId)

  function markSelectedDone() {
    setRuns((current) =>
      current.map((run) => (run.id === selectedId ? { ...run, status: "done" as const } : run)),
    )
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <RunList
        runs={runs}
        filterable
        selectedId={selectedId}
        onSelect={(run) => setSelectedId(run.id)}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p
          aria-live="polite"
          className="truncate font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
        >
          {selected ? `Selected · ${selected.title}` : "No run selected"}
        </p>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={selected?.status === "done"}
          onClick={markSelectedDone}
          className="min-h-9 sm:min-h-7"
        >
          Mark selected done
        </Button>
      </div>
    </div>
  )
}
