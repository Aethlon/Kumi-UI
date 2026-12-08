import { cn } from "@/lib/utils"

type GanttStatus = "complete" | "running" | "pending"

interface GanttTask {
  label: string
  /** start offset in percent of the timeline */
  start: number
  /** duration in percent of the timeline */
  duration: number
  status?: GanttStatus
}

const BAR_STYLES: Record<GanttStatus, string> = {
  complete: "bg-brand",
  running: "bg-rx-amber",
  pending: "bg-muted-foreground/40",
}

function GanttChart({
  tasks,
  weeks = ["W1", "W2", "W3", "W4"],
  className,
}: {
  tasks: GanttTask[]
  weeks?: string[]
  className?: string
}) {
  return (
    <div data-slot="gantt-chart" className={cn("flex w-full max-w-xl flex-col gap-2", className)}>
      <div className="flex items-center gap-3">
        <span className="w-36 shrink-0" aria-hidden />
        <div className="flex flex-1 justify-between font-dotmatrix text-[0.65rem] text-muted-foreground">
          {weeks.map((week) => (
            <span key={week}>{week}</span>
          ))}
        </div>
      </div>
      {tasks.map((task) => (
        <div key={task.label} className="flex items-center gap-3">
          <span className="w-36 shrink-0 truncate text-sm font-normal text-foreground">
            {task.label}
          </span>
          <div className="relative h-6 flex-1 rounded-md bg-muted/40">
            <span
              aria-hidden
              className="absolute inset-y-0 left-1/4 w-px bg-border/60"
            />
            <span
              aria-hidden
              className="absolute inset-y-0 left-2/4 w-px bg-border/60"
            />
            <span
              aria-hidden
              className="absolute inset-y-0 left-3/4 w-px bg-border/60"
            />
            <div
              role="progressbar"
              aria-valuenow={Math.round(task.duration)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${task.label} (${task.status ?? "pending"})`}
              className={cn(
                "absolute top-1/2 h-3.5 -translate-y-1/2 rounded-full transition-all duration-500 ease-[var(--ease-smooth)]",
                BAR_STYLES[task.status ?? "pending"],
              )}
              style={{
                left: `${Math.min(94, Math.max(0, task.start))}%`,
                width: `${Math.min(100 - Math.max(0, task.start), Math.max(2, task.duration))}%`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export { GanttChart }
export type { GanttTask }
