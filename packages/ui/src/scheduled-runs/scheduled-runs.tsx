import * as React from "react"
import { cn } from "@kumi/utils"

interface ScheduledRunSession {
  day: string
  limit: number
  tasks: { id: string; title: string; units: number; split?: boolean }[]
}

function ScheduledRuns({
  sessions,
  title = "Scheduled sessions",
  className,
}: {
  sessions: ScheduledRunSession[]
  title?: string
  className?: string
}) {
  const [selectedDay, setSelectedDay] = React.useState(sessions[0]?.day ?? "")
  const active = sessions.find((s) => s.day === selectedDay) ?? sessions[0]

  return (
    <section
      data-slot="scheduled-runs"
      aria-label={title}
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-micro">{title}</p>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {sessions.length} SESSIONS
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {sessions.map((session) => {
          const used = session.tasks.reduce((sum, t) => sum + t.units, 0)
          const pct = Math.min(100, Math.round((used / Math.max(1, session.limit)) * 100))
          const isSelected = session.day === active?.day
          return (
            <button
              key={session.day}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedDay(session.day)}
              className={cn(
                "flex flex-col gap-2 rounded-xl p-2.5 text-left transition-all outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                isSelected
                  ? "bg-muted/80 shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_28%,transparent)]"
                  : "bg-muted/35 hover:bg-muted/55",
              )}
            >
              <span className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
                {session.day}
              </span>
              <div className="flex h-14 flex-col justify-end gap-0.5">
                {session.tasks.map((task) => (
                  <span
                    key={task.id}
                    className={cn(
                      "block rounded-[2px]",
                      task.split
                        ? "border border-dashed border-foreground/50 bg-foreground/25"
                        : "bg-foreground/80",
                    )}
                    style={{ height: `${Math.max(20, (task.units / session.limit) * 100)}%` }}
                  />
                ))}
              </div>
              <span className="font-dotmatrix text-[0.65rem] text-foreground tabular-nums">
                {pct}%
              </span>
            </button>
          )
        })}
      </div>

      {active ? (
        <ul className="grid gap-1.5 rounded-xl bg-muted/40 p-2.5">
          {active.tasks.map((task) => (
            <li key={task.id} className="flex items-center justify-between gap-2 text-xs">
              <span className="truncate text-foreground">{task.title}</span>
              <span className="shrink-0 font-dotmatrix text-muted-foreground tabular-nums">
                {task.units}U{task.split ? " · SPLIT" : ""}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}

export { ScheduledRuns }
export type { ScheduledRunSession }
