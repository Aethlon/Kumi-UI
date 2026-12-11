import * as React from "react"
import { LayoutGridIcon as SquaresFour } from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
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
  subtitle,
  cost = "$0.18",
  eta = "14s left",
  showTelemetry = true,
  className,
}: {
  tasks: FanOutTask[]
  title?: string
  subtitle?: string
  cost?: string
  eta?: string
  showTelemetry?: boolean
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
    <AgentSurface
      data-slot="fan-out-grid"
      aria-label={title}
      className={cn("max-w-lg", className)}
    >
      <AgentSurfaceHeader
        icon={<SquaresFour size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={counts.failed > 0 ? "failed" : counts.running > 0 ? "running" : "done"}
            label={eta}
          />
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            {
              label: "Done",
              value: (
                <span key={`done-${counts.done}`} className="s02-check-pop inline-block motion-reduce:animate-none">
                  {counts.done}/{tasks.length}
                </span>
              ),
            },
            {
              label: "Running",
              value: <span key={`running-${counts.running}`} className="s02-check-pop inline-block motion-reduce:animate-none">{counts.running}</span>,
            },
            {
              label: "Failed",
              value: <span key={`failed-${counts.failed}`} className="s02-check-pop inline-block motion-reduce:animate-none">{counts.failed}</span>,
            },
            { label: "Cost", value: cost },
          ]}
        />
      ) : null}

      <div className="s02-list-in grid grid-cols-6 gap-1.5 motion-reduce:[&>*]:animate-none motion-reduce:[&>*]:opacity-100 sm:grid-cols-8">
        {tasks.map((task) => {
          const isSelected = task.id === selectedId
          return (
            <button
              key={task.id}
              type="button"
              data-status={task.status}
              aria-label={`${task.label}: ${task.status}`}
              aria-pressed={isSelected}
              onClick={() => setSelectedId(task.id)}
              className={cn(
                "relative h-11 min-w-0 rounded-md transition-[background-color,transform,box-shadow] duration-200 ease-[var(--ease-snappy)] outline-none active:scale-95 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:h-7",
                task.status === "done" && "bg-rx-emerald/80",
                task.status === "running" && "bg-rx-sky/70 s02-breathe",
                task.status === "retrying" && "bg-rx-amber/50 ring-1 ring-rx-amber/70",
                task.status === "failed" && "bg-rx-rose/60 ring-1 ring-rx-rose/80",
                task.status === "queued" && "bg-muted/35",
                isSelected && "scale-105 ring-2 ring-brand",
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

      <div className="flex min-h-9 flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/40 px-3 py-2 text-xs">
        {selected ? (
          <div key={selected.id} className="s02-reveal flex min-w-0 flex-1 flex-wrap items-center justify-between gap-2 motion-reduce:animate-none">
            <span className="truncate font-dotmatrix text-foreground">{selected.label}</span>
            <span className="flex items-center gap-1.5 font-dotmatrix text-muted-foreground uppercase tabular-nums">
              <span
                aria-hidden
                className={cn(
                  "size-1.5 shrink-0 rounded-full",
                  selected.status === "done" && "bg-rx-emerald",
                  selected.status === "running" && "bg-rx-sky s02-breathe",
                  selected.status === "retrying" && "bg-rx-amber",
                  selected.status === "failed" && "bg-rx-rose",
                  selected.status === "queued" && "bg-muted-foreground/50",
                )}
              />
              {selected.status}
              {selected.worker ? ` · ${selected.worker}` : ""}
              {selected.duration ? ` · ${selected.duration}` : ""}
            </span>
          </div>
        ) : (
          <span className="text-muted-foreground">Select a shard to inspect</span>
        )}
      </div>
    </AgentSurface>
  )
}

export { FanOutGrid }
export type { FanOutCellStatus, FanOutTask }
