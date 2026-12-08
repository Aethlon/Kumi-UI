import * as React from "react"

import { cn } from "@/lib/utils"

type AgentBoardStatus = "needs" | "running" | "done"

interface AgentBoardTask {
  id: string
  title: string
  agent: string
  status: AgentBoardStatus
  detail?: string
}

interface DragState {
  taskId: string
  fromStatus: AgentBoardStatus
}

const COLUMNS: { id: AgentBoardStatus; title: string }[] = [
  { id: "needs", title: "Needs you" },
  { id: "running", title: "Running" },
  { id: "done", title: "Done" },
]

const STATUS_DOT: Record<AgentBoardStatus, string> = {
  needs: "bg-brand",
  running: "bg-rx-sky",
  done: "bg-muted-foreground/40",
}

function agentInitials(agent: string) {
  const parts = agent.trim().split(/[\s\-_]+/).filter(Boolean)
  const first = parts[0] ?? ""
  const second = parts[1] ?? ""
  if (second) return `${first[0] ?? ""}${second[0] ?? ""}`.toUpperCase()
  return first.slice(0, 2).toUpperCase() || "•"
}

function AgentBoard({
  tasks: initialTasks,
  onMove,
  className,
}: {
  tasks: AgentBoardTask[]
  onMove?: (taskId: string, toStatus: AgentBoardStatus) => void
  className?: string
}) {
  const [tasks, setTasks] = React.useState(initialTasks)
  const [dragging, setDragging] = React.useState<DragState | null>(null)
  const [overColumn, setOverColumn] = React.useState<AgentBoardStatus | null>(null)

  React.useEffect(() => {
    setTasks(initialTasks)
  }, [initialTasks])

  function drop(toStatus: AgentBoardStatus) {
    if (!dragging || dragging.fromStatus === toStatus) {
      setDragging(null)
      setOverColumn(null)
      return
    }
    const task = tasks.find((item) => item.id === dragging.taskId)
    if (!task) return
    setTasks((current) =>
      current.map((item) =>
        item.id === dragging.taskId ? { ...item, status: toStatus } : item,
      ),
    )
    onMove?.(dragging.taskId, toStatus)
    setDragging(null)
    setOverColumn(null)
  }

  return (
    <div
      data-slot="agent-board"
      className={cn("flex w-full items-start gap-3 overflow-x-auto pb-2", className)}
    >
      {COLUMNS.map((column) => {
        const columnTasks = tasks.filter((task) => task.status === column.id)
        return (
          <div
            key={column.id}
            onDragOver={(event) => {
              event.preventDefault()
              setOverColumn(column.id)
            }}
            onDragLeave={() =>
              setOverColumn((current) => (current === column.id ? null : current))
            }
            onDrop={(event) => {
              event.preventDefault()
              drop(column.id)
            }}
            className={cn(
              "flex w-56 shrink-0 flex-col gap-2 rounded-2xl p-2 transition-colors duration-200 ease-[var(--ease-snappy)]",
              overColumn === column.id ? "bg-brand/10" : "bg-muted/30",
            )}
          >
            <div className="flex items-center gap-2 px-1.5 pt-1">
              <span
                aria-hidden
                className={cn("size-1.5 shrink-0 rounded-full", STATUS_DOT[column.id])}
              />
              <p className="text-micro">{column.title}</p>
              <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">
                {columnTasks.length}
              </span>
            </div>
            {columnTasks.map((task) => (
              <div
                key={task.id}
                draggable
                onDragStart={() =>
                  setDragging({ taskId: task.id, fromStatus: task.status })
                }
                onDragEnd={() => {
                  setDragging(null)
                  setOverColumn(null)
                }}
                className={cn(
                  "cursor-grab rounded-xl bg-card p-3 shadow-[var(--shadow-surface)] transition-all duration-200 ease-[var(--ease-snappy)] hover:scale-[1.01] active:cursor-grabbing",
                  dragging?.taskId === task.id && "opacity-40",
                )}
              >
                <div className="flex items-start gap-2.5">
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-lg font-dotmatrix text-[0.65rem]",
                      task.status === "needs"
                        ? "bg-brand/10 text-brand"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {agentInitials(task.agent)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-normal text-foreground">{task.title}</p>
                    <p className="mt-1 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                      {task.detail ?? task.agent.toUpperCase()}
                    </p>
                  </div>
                  <span
                    aria-hidden
                    className={cn("mt-1.5 size-1.5 shrink-0 rounded-full", STATUS_DOT[task.status])}
                  />
                </div>
              </div>
            ))}
            {columnTasks.length === 0 ? (
              <p className="px-2 py-4 text-center text-xs font-normal text-muted-foreground">
                Drop cards here
              </p>
            ) : null}
          </div>
        )
      })}
    </div>
  )
}

export { AgentBoard }
export type { AgentBoardStatus, AgentBoardTask }
