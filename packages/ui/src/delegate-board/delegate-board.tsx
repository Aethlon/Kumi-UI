import * as React from "react"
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
  className,
}: {
  agents: DelegateAgent[]
  tasks: DelegateTask[]
  title?: string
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

  return (
    <section
      data-slot="delegate-board"
      aria-label={title}
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-micro">{title}</p>
        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>Auto-route</span>
          <Switch checked={autoAssign} onCheckedChange={toggleAuto} aria-label="Auto-route tasks" />
        </label>
      </div>

      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div className="grid gap-1.5 content-start rounded-xl bg-muted/35 p-2.5">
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
                    selected ? "bg-foreground text-background" : "bg-card text-foreground",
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
              <div key={agent.id} className="rounded-xl bg-muted/35 p-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm text-foreground">{agent.name}</p>
                    <p className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                      BUSY ~{totalMin}M · {assignedTasks.length} TASKS
                    </p>
                  </div>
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
            )
          })}
        </div>
      </div>
    </section>
  )
}

export { DelegateBoard }
export type { DelegateAgent, DelegateTask }
