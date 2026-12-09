import * as React from "react"
import { cn } from "@kumi/utils"

type FanOutCellStatus = "done" | "running" | "retrying" | "failed" | "queued"

interface FanOutTask {
  id: string
  label: string
  status: FanOutCellStatus
  worker?: string
  duration?: string
}

function FanOutGrid({
  tasks,
  title = "Worker fan-out",
  cost = "$0.18",
  eta = "14s left",
  className,
}: {
  tasks: FanOutTask[]
  title?: string
  cost?: string
  eta?: string
  className?: string
}) {
  const [selectedId, setSelectedId] = React.useState<string | null>(
    () => tasks.find((t) => t.status === "failed" || t.status === "running")?.id ?? tasks[0]?.id ?? null,
  )

  const counts = React.useMemo(() => {
    const out = { done: 0, running: 0, retrying: 0, failed: 0, queued: 0 }
    tasks.forEach((t) => {
      out[t.status] += 1
    })
    return out
  }, [tasks])

  const selected = tasks.find((t) => t.id === selectedId)

  return (
    <section
      data-slot="fan-out-grid"
      aria-label={title}
      className={cn(
        "flex w-full max-w-lg flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-micro">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {counts.done}/{tasks.length} DONE · {cost} · {eta.toUpperCase()}
        </p>
      </div>

      <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-8">
        {tasks.map((task) => {
          const isSelected = task.id === selectedId
          return (
            <button
              key={task.id}
              type="button"
              aria-label={`${task.label}: ${task.status}`}
              aria-pressed={isSelected}
              onClick={() => setSelectedId(task.id)}
              className={cn(
                "relative h-7 rounded-md transition-all duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                task.status === "done" && "bg-foreground/85",
                task.status === "running" && "bg-foreground/55 s02-breathe",
                task.status === "retrying" && "bg-muted ring-1 ring-foreground/40",
                task.status === "failed" && "bg-muted ring-1 ring-foreground/65",
                task.status === "queued" && "bg-muted/35",
                isSelected && "scale-105 ring-2 ring-foreground",
              )}
            >
              {task.status === "failed" ? (
                <span aria-hidden className="font-dotmatrix text-[0.65rem] text-foreground">
                  !
                </span>
              ) : null}
            </button>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/40 px-3 py-2 text-xs">
        {selected ? (
          <>
            <span className="truncate font-dotmatrix text-foreground">{selected.label}</span>
            <span className="font-dotmatrix text-muted-foreground uppercase tabular-nums">
              {selected.status}
              {selected.worker ? ` · ${selected.worker}` : ""}
              {selected.duration ? ` · ${selected.duration}` : ""}
            </span>
          </>
        ) : (
          <span className="text-muted-foreground">Select a shard to inspect</span>
        )}
      </div>

      <div className="flex flex-wrap gap-3 font-dotmatrix text-[0.65rem] text-muted-foreground uppercase tabular-nums">
        <span>{counts.running} RUNNING</span>
        <span>{counts.retrying} RETRY</span>
        <span>{counts.failed} FAILED</span>
        <span>{counts.queued} QUEUED</span>
      </div>
    </section>
  )
}

export { FanOutGrid }
export type { FanOutCellStatus, FanOutTask }
