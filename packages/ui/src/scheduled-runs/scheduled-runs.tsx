import * as React from "react"
import { CalendarBlankIcon as CalendarBlank } from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { cn } from "@kumi/utils"

interface ScheduledRunSession {
  day: string
  limit: number
  tasks: { id: string; title: string; units: number; split?: boolean }[]
}

/* Remounts on change so the short eased entrance replays: readings roll. */
function RollValue({ value }: { value: React.ReactNode }) {
  return (
    <span
      key={String(value)}
      data-motion="roll"
      className="inline-block tabular-nums [animation:s02-item-in_240ms_var(--ease-snappy)]"
    >
      {value}
    </span>
  )
}

function ScheduledRuns({
  sessions,
  title = "Scheduled sessions",
  subtitle,
  showTelemetry = true,
  className,
}: {
  sessions: ScheduledRunSession[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  className?: string
}) {
  const [selectedDay, setSelectedDay] = React.useState(sessions[0]?.day ?? "")
  const active = sessions.find((s) => s.day === selectedDay) ?? sessions[0]
  const activeUsed = active ? active.tasks.reduce((s, t) => s + t.units, 0) : 0
  const activePct = active ? Math.min(100, Math.round((activeUsed / Math.max(1, active.limit)) * 100)) : 0

  return (
    <AgentSurface
      data-slot="scheduled-runs"
      aria-label={title}
      className={cn("max-w-2xl", className)}
    >
      <AgentSurfaceHeader
        icon={<CalendarBlank size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <span key={sessions.length} data-motion="status" className="inline-flex [animation:s02-item-in_200ms_var(--ease-snappy)]">
            <AgentStatusPill status="done" label={`${sessions.length} Sessions`} />
          </span>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Day", value: <RollValue value={active?.day ?? "—"} /> },
            { label: "Tasks", value: <RollValue value={active?.tasks.length ?? 0} /> },
            { label: "Units", value: <RollValue value={`${activeUsed}/${active?.limit ?? 0}`} /> },
            { label: "Load", value: <RollValue value={`${activePct}%`} /> },
          ]}
        />
      ) : null}

      <div className="grid grid-cols-5 gap-2">
        {sessions.map((session) => {
          const used = session.tasks.reduce((sum, t) => sum + t.units, 0)
          const pct = Math.min(100, Math.round((used / Math.max(1, session.limit)) * 100))
          const loadTone = pct >= 100 ? "over" : pct >= 80 ? "high" : "normal"
          const isSelected = session.day === active?.day
          return (
            <button
              key={session.day}
              type="button"
              aria-pressed={isSelected}
              data-load={loadTone}
              onClick={() => setSelectedDay(session.day)}
              className={cn(
                "flex min-w-0 flex-col gap-2 rounded-xl p-2.5 text-left outline-none transition-[background-color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none",
                isSelected
                  ? "bg-muted/85 shadow-[var(--shadow-surface)]"
                  : "bg-muted/35 hover:bg-muted/55",
              )}
            >
              <span className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
                {session.day}
              </span>
              <div className="s02-list-in flex h-14 flex-col justify-end gap-0.5">
                {session.tasks.map((task) => (
                  <span
                    key={task.id}
                    data-tone={task.split ? "split" : loadTone}
                    title={`${task.title} · ${task.units}U${task.split ? " · split" : ""}`}
                    className={cn(
                      "block rounded-[2px] transition-[height,background-color] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                      task.split
                        ? loadTone === "over"
                          ? "border border-dashed border-rx-rose/60 bg-rx-rose/25"
                          : "border border-dashed border-rx-violet/60 bg-rx-violet/25"
                        : loadTone === "over"
                          ? "bg-rx-rose/80"
                          : loadTone === "high"
                            ? "bg-rx-amber/80"
                            : "bg-brand/80",
                    )}
                    style={{ height: `${Math.max(20, (task.units / session.limit) * 100)}%` }}
                  />
                ))}
              </div>
              <span className="font-dotmatrix text-[0.65rem] text-foreground tabular-nums">
                <RollValue value={`${pct}%`} />
              </span>
            </button>
          )
        })}
      </div>

      {active ? (
        <ul
          key={active.day}
          className="s02-list-in grid gap-1.5 rounded-xl bg-muted/40 p-2.5"
          aria-label={`${active.day} tasks`}
        >
          {active.tasks.map((task) => (
            <li key={task.id} className="flex min-w-0 items-center justify-between gap-2 text-xs">
              <span className="truncate text-foreground">{task.title}</span>
              <span className="shrink-0 font-dotmatrix text-muted-foreground tabular-nums">
                {task.units}U{task.split ? " · SPLIT" : ""}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </AgentSurface>
  )
}

export { ScheduledRuns }
export type { ScheduledRunSession }
