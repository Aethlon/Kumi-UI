import * as React from "react"
import { ShareNetworkIcon as ShareNetwork } from "@kumi/icons"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { Switch } from "../switch/switch"
import { cn } from "@kumi/utils"

interface DelegateAgent {
  id: string
  name: string
  busyMinutes: number
}

interface DelegateTask {
  id: string
  title: string
  estimateMinutes: number
  assignedTo?: string
}

function DelegateBoard({
  agents,
  tasks: initialTasks,
  title = "Delegate work",
  subtitle,
  showTelemetry = true,
  className,
}: {
  agents: DelegateAgent[]
  tasks: DelegateTask[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  className?: string
}) {
  const [tasks, setTasks] = React.useState(initialTasks)
  const [selectedTaskId, setSelectedTaskId] = React.useState<string | null>(
    () => initialTasks.find((t) => !t.assignedTo)?.id ?? null,
  )
  const [autoAssign, setAutoAssign] = React.useState(false)

  function projectedMinutes(agent: DelegateAgent) {
    const extra = tasks
      .filter((t) => t.assignedTo === agent.id)
      .reduce((sum, t) => sum + t.estimateMinutes, 0)
    return agent.busyMinutes + extra
  }

  function assignTo(agentId: string) {
    if (!selectedTaskId) return
    setTasks((prev) =>
      prev.map((t) => (t.id === selectedTaskId ? { ...t, assignedTo: agentId } : t)),
    )
    const nextUnassigned = tasks.find((t) => t.id !== selectedTaskId && !t.assignedTo)
    setSelectedTaskId(nextUnassigned?.id ?? null)
  }

  function toggleAuto(checked: boolean) {
    setAutoAssign(checked)
    if (!checked || agents.length === 0) return
    setTasks((prev) => {
      const runningLoads = Object.fromEntries(agents.map((a) => [a.id, a.busyMinutes]))
      return prev.map((t) => {
        if (t.assignedTo) {
          runningLoads[t.assignedTo] = (runningLoads[t.assignedTo] ?? 0) + t.estimateMinutes
          return t
        }
        const lightest = [...agents].sort(
          (a, b) => runningLoads[a.id] - runningLoads[b.id],
        )[0]
        runningLoads[lightest.id] += t.estimateMinutes
        return { ...t, assignedTo: lightest.id }
      })
    })
    setSelectedTaskId(null)
  }

  const unassigned = tasks.filter((t) => !t.assignedTo)
  const assignedCount = tasks.length - unassigned.length
  const maxLoad = Math.max(1, ...agents.map((agent) => projectedMinutes(agent)))

  return (
    <AgentSurface
      data-slot="delegate-board"
      aria-label={title}
      className={cn("max-w-2xl", className)}
    >
      <AgentSurfaceHeader
        icon={<ShareNetwork size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <div className="flex min-h-11 items-center gap-2 text-xs text-muted-foreground sm:min-h-0">
            <span>Auto-route</span>
            <Switch
              checked={autoAssign}
              onCheckedChange={toggleAuto}
              aria-label="Auto-route tasks"
            />
          </div>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Queued", value: unassigned.length },
            { label: "Assigned", value: assignedCount },
            { label: "Agents", value: agents.length },
            {
              label: "Mode",
              value: (
                <span key={autoAssign ? "auto" : "manual"} className="inline-block motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]">
                  {autoAssign ? "Auto" : "Manual"}
                </span>
              ),
            },
          ]}
        />
      ) : null}

      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div className="grid content-start gap-1.5 rounded-xl bg-muted/35 p-2.5">
          <span className="text-micro px-1">Queue ({unassigned.length})</span>
          <div
            data-open={unassigned.length === 0 ? "true" : "false"}
            aria-hidden={unassigned.length > 0 ? true : undefined}
            className="grid grid-rows-[0fr] transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none data-[open=true]:grid-rows-[1fr] data-[open=true]:opacity-100 data-[open=false]:opacity-0"
          >
            <p className="min-h-0 overflow-hidden px-1 text-xs text-muted-foreground">
              All queued work assigned.
            </p>
          </div>
          {unassigned.length > 0 ? (
            <div className="grid max-h-80 gap-1.5 overflow-y-auto overscroll-contain">
              {unassigned.map((task) => {
                const selected = task.id === selectedTaskId
                return (
                  <button
                    key={task.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSelectedTaskId(task.id)}
                    className={cn(
                      "flex min-h-11 items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs outline-none transition-[background-color,color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none",
                      selected
                        ? "bg-foreground text-background"
                        : "bg-card text-foreground shadow-[var(--shadow-surface)] hover:bg-muted/60",
                    )}
                  >
                    <span className="truncate">{task.title}</span>
                    <span className="shrink-0 font-dotmatrix text-[0.65rem] opacity-75">
                      +{task.estimateMinutes}m
                    </span>
                  </button>
                )
              })}
            </div>
          ) : null}
        </div>

        <div className="grid gap-2">
          {agents.map((agent) => {
            const totalMin = projectedMinutes(agent)
            const assignedTasks = tasks.filter((t) => t.assignedTo === agent.id)
            const loadPct = Math.min(100, Math.round((totalMin / maxLoad) * 100))
            return (
              <div
                key={agent.id}
                data-assigned={assignedTasks.length > 0 || undefined}
                className="flex flex-col gap-2 rounded-xl bg-muted/35 p-3 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <AgentMark name={agent.name} active={assignedTasks.length > 0} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-sm text-foreground">{agent.name}</p>
                      <p className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                        BUSY ~{totalMin}M · {assignedTasks.length} TASKS
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span key={assignedTasks.length} className="inline-flex motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]">
                      <AgentStatusPill status={assignedTasks.length > 0 ? "running" : "idle"} />
                    </span>
                    <Button
                      size="xs"
                      variant="secondary"
                      disabled={!selectedTaskId}
                      onClick={() => assignTo(agent.id)}
                      className="min-h-11 active:scale-[0.98] sm:min-h-6"
                    >
                      Assign
                    </Button>
                  </div>
                </div>
                <div
                  role="img"
                  aria-label={`${agent.name} projected load ${loadPct}%`}
                  className="h-1 w-full overflow-hidden rounded-full bg-muted"
                >
                  <span
                    data-part="load-fill"
                    className="block h-full rounded-full bg-brand/70 transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
                    style={{ width: `${loadPct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </AgentSurface>
  )
}

export { DelegateBoard }
export type { DelegateAgent, DelegateTask }
