import * as React from "react"
import { ShareNetwork } from "@phosphor-icons/react"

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
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>Auto-route</span>
            <Switch
              checked={autoAssign}
              onCheckedChange={toggleAuto}
              aria-label="Auto-route tasks"
            />
          </label>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Queued", value: unassigned.length },
            { label: "Assigned", value: assignedCount },
            { label: "Agents", value: agents.length },
            { label: "Mode", value: autoAssign ? "Auto" : "Manual" },
          ]}
        />
      ) : null}

      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div className="grid content-start gap-1.5 rounded-xl bg-muted/35 p-2.5">
          <span className="text-micro px-1">Queue ({unassigned.length})</span>
          {unassigned.length === 0 ? (
            <p className="px-1 py-4 text-xs text-muted-foreground">All queued work assigned.</p>
          ) : (
            unassigned.map((task) => {
              const selected = task.id === selectedTaskId
              return (
                <button
                  key={task.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedTaskId(task.id)}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    selected
                      ? "bg-foreground text-background"
                      : "bg-card text-foreground shadow-[var(--shadow-surface)]",
                  )}
                >
                  <span className="truncate">{task.title}</span>
                  <span className="shrink-0 font-dotmatrix text-[0.65rem] opacity-75">
                    +{task.estimateMinutes}m
                  </span>
                </button>
              )
            })
          )}
        </div>

        <div className="grid gap-2">
          {agents.map((agent) => {
            const totalMin = projectedMinutes(agent)
            const assignedTasks = tasks.filter((t) => t.assignedTo === agent.id)
            return (
              <div
                key={agent.id}
                className="flex flex-col gap-2 rounded-xl bg-muted/35 p-3"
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
                    <AgentStatusPill status={assignedTasks.length > 0 ? "running" : "idle"} />
                    <Button
                      size="xs"
                      variant="secondary"
                      disabled={!selectedTaskId}
                      onClick={() => assignTo(agent.id)}
                    >
                      Assign
                    </Button>
                  </div>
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
