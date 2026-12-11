import * as React from "react"
import { ArrowLeftIcon as ArrowLeft, ArrowRightIcon as ArrowRight } from "@kumi/icons"

import { Button } from "../button/button"
import { cn } from "@kumi/utils"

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
  needs: "bg-rx-amber",
  running: "bg-rx-sky s02-breathe",
  done: "bg-rx-emerald",
}

const STATUS_TILE: Record<AgentBoardStatus, string> = {
  needs: "bg-rx-amber/15 text-rx-amber ring-1 ring-rx-amber/25",
  running: "bg-rx-sky/15 text-rx-sky ring-1 ring-rx-sky/25",
  done: "bg-rx-emerald/12 text-rx-emerald ring-1 ring-rx-emerald/25",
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
  const [activeMobileCol, setActiveMobileCol] = React.useState<AgentBoardStatus>("needs")
  const [announcement, setAnnouncement] = React.useState("")

  React.useEffect(() => {
    setTasks(initialTasks)
  }, [initialTasks])

  function moveTask(taskId: string, toStatus: AgentBoardStatus) {
    const moved = tasks.find((item) => item.id === taskId)
    const column = COLUMNS.find((item) => item.id === toStatus)
    if (moved && column) setAnnouncement(`Moved ${moved.title} to ${column.title}`)
    setTasks((current) =>
      current.map((item) =>
        item.id === taskId ? { ...item, status: toStatus } : item,
      ),
    )
    onMove?.(taskId, toStatus)
  }

  function drop(toStatus: AgentBoardStatus) {
    if (!dragging || dragging.fromStatus === toStatus) {
      setDragging(null)
      setOverColumn(null)
      return
    }
    const task = tasks.find((item) => item.id === dragging.taskId)
    if (!task) return
    moveTask(dragging.taskId, toStatus)
    setDragging(null)
    setOverColumn(null)
  }

  return (
    <div data-slot="agent-board" className={cn("grid w-full gap-3", className)}>
      <span aria-live="polite" className="sr-only">
        {announcement}
      </span>

      {/* Mobile column switcher — keeps 3-column kanban completely usable on narrow screens without tiny drag targets */}
      <div
        role="tablist"
        aria-label="Board columns"
        className="grid grid-cols-3 gap-1 rounded-lg bg-muted/40 p-1 md:hidden"
      >
        {COLUMNS.map((column) => {
          const count = tasks.filter((task) => task.status === column.id).length
          const selected = activeMobileCol === column.id
          return (
            <button
              key={column.id}
              type="button"
              role="tab"
              aria-selected={selected}
              data-selected={selected || undefined}
              onClick={() => setActiveMobileCol(column.id)}
              className={cn(
                "flex min-h-11 items-center justify-center gap-1.5 rounded-md px-2 text-xs outline-none transition-[background-color,color,transform,box-shadow] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] motion-reduce:transition-none",
                selected
                  ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span className="truncate">{column.title}</span>
              <span
                key={count}
                className="s02-pop-in font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums"
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {COLUMNS.map((column, colIndex) => {
          const columnTasks = tasks.filter((task) => task.status === column.id)
          const prevStatus = COLUMNS[colIndex - 1]?.id
          const nextStatus = COLUMNS[colIndex + 1]?.id
          const isOver = overColumn === column.id

          return (
            <div
              key={column.id}
              data-column={column.id}
              data-over={isOver || undefined}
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
                "flex min-w-0 flex-col gap-2 rounded-xl p-2 transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                isOver
                  ? "bg-foreground/8 ring-1 ring-foreground/20"
                  : "bg-muted/35",
                activeMobileCol !== column.id && "hidden md:flex",
              )}
            >
              <div className="flex items-center gap-2 px-1.5 pt-1">
                <span
                  aria-hidden
                  className={cn("size-1.5 shrink-0 rounded-full", STATUS_DOT[column.id])}
                />
                <p className="text-micro">{column.title}</p>
                <span className="ml-auto font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  {columnTasks.length}
                </span>
              </div>
              {columnTasks.map((task) => (
                <div
                  key={task.id}
                  data-task={task.id}
                  data-status={task.status}
                  draggable
                  onDragStart={() =>
                    setDragging({ taskId: task.id, fromStatus: task.status })
                  }
                  onDragEnd={() => {
                    setDragging(null)
                    setOverColumn(null)
                  }}
                  className={cn(
                    "group/boardcard s02-pop-in cursor-grab rounded-lg bg-card p-3 shadow-[var(--shadow-surface)] transition-[transform,opacity,box-shadow] duration-200 ease-[var(--ease-snappy)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)] active:cursor-grabbing motion-reduce:transition-none",
                    dragging?.taskId === task.id && "opacity-40",
                  )}
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      aria-hidden
                      className={cn(
                        "flex size-7 shrink-0 items-center justify-center rounded-md font-dotmatrix text-[0.65rem] transition-[background-color,color,box-shadow] duration-200 ease-[var(--ease-snappy)]",
                        STATUS_TILE[task.status],
                      )}
                    >
                      {agentInitials(task.agent)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-normal leading-snug text-foreground">
                        {task.title}
                      </p>
                      <p className="mt-1 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                        {task.detail ?? task.agent.toUpperCase()}
                      </p>
                    </div>
                  </div>
                  {(prevStatus || nextStatus) ? (
                    <div className="mt-2.5 flex items-center justify-end gap-1 border-t border-border/25 pt-2 md:opacity-0 md:transition-opacity md:duration-150 md:group-focus-within/boardcard:opacity-100 md:group-hover/boardcard:opacity-100">
                      {prevStatus ? (
                        <Button
                          variant="ghost"
                          size="xs"
                          onClick={() => moveTask(task.id, prevStatus)}
                          aria-label={`Move ${task.title} to ${COLUMNS[colIndex - 1].title}`}
                          className="h-7 gap-1 px-2 font-dotmatrix text-[0.65rem] active:bg-accent max-sm:h-11"
                        >
                          <ArrowLeft size={12} weight="light" aria-hidden />
                          <span className="md:hidden">{COLUMNS[colIndex - 1].title}</span>
                        </Button>
                      ) : null}
                      {nextStatus ? (
                        <Button
                          variant="ghost"
                          size="xs"
                          onClick={() => moveTask(task.id, nextStatus)}
                          aria-label={`Move ${task.title} to ${COLUMNS[colIndex + 1].title}`}
                          className="h-7 gap-1 px-2 font-dotmatrix text-[0.65rem] active:bg-accent max-sm:h-11"
                        >
                          <span className="md:hidden">{COLUMNS[colIndex + 1].title}</span>
                          <ArrowRight size={12} weight="light" aria-hidden />
                        </Button>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              ))}
              {columnTasks.length === 0 ? (
                <p
                  key={`${column.id}-empty`}
                  className="s02-pop-in px-2 py-6 text-center text-xs font-normal text-muted-foreground"
                >
                  No tasks in this lane
                </p>
              ) : null}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export { AgentBoard }
export type { AgentBoardStatus, AgentBoardTask }
