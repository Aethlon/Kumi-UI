import * as React from "react"

import { Button } from "@kumi/ui/button"
import { WorkerRow } from "@kumi/ui/worker-row"
import type { WorkerStatusValue } from "@kumi/ui/worker-row"

interface DemoWorker {
  name: string
  role: string
  task: string
  progress?: number
  meta: string
}

const WORKERS: DemoWorker[] = [
  { name: "Builder", role: "Implementation", task: "settings.tsx · wiring toggles", progress: 62, meta: "03:12" },
  { name: "Explorer", role: "Repository analysis", task: "mapping call graph", progress: 28, meta: "01:04" },
  { name: "Reviewer", role: "Validation", task: "queued for handoff", meta: "—" },
]

export default function WorkerRowExample() {
  const [selected, setSelected] = React.useState("Builder")
  const [paused, setPaused] = React.useState(false)

  function statusFor(worker: DemoWorker): WorkerStatusValue {
    if (worker.name === selected && paused) return "paused"
    if (worker.name === "Reviewer") return "queued"
    return "running"
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-col gap-1 rounded-2xl border border-border/35 bg-card p-2">
        {WORKERS.map((worker) => (
          <WorkerRow
            key={worker.name}
            name={worker.name}
            role={worker.role}
            task={worker.task}
            progress={worker.progress}
            meta={worker.meta}
            status={statusFor(worker)}
            selected={selected === worker.name}
            onSelect={setSelected}
          />
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p
          aria-live="polite"
          className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
        >
          Selected · {selected}
        </p>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
          className="min-h-9 sm:min-h-7"
        >
          {paused ? "Resume selected" : "Pause selected"}
        </Button>
      </div>
    </div>
  )
}
