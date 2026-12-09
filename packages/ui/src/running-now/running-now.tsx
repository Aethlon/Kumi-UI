import * as React from "react"
import { CaretDown, Pause, Play } from "@phosphor-icons/react"

import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface RunningTask {
  id: string
  agent: string
  step: string
  waitingOnUser?: boolean
  paused?: boolean
}

function RunningNow({
  tasks: initialTasks,
  onOpen,
  className,
}: {
  tasks: RunningTask[]
  onOpen?: (id: string) => void
  className?: string
}) {
  const [open, setOpen] = React.useState(true)
  const [tasks, setTasks] = React.useState(initialTasks)

  const activeCount = tasks.filter((t) => !t.paused).length

  return (
    <div
      data-slot="running-now"
      className={cn("flex w-full max-w-sm flex-col gap-2", className)}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-10 w-full items-center justify-between gap-2 rounded-full bg-card px-3.5 py-2 text-xs shadow-[var(--shadow-card)] transition-colors hover:bg-muted/65 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <span className="flex items-center gap-2">
          <span
            aria-hidden
            className={cn(
              "size-2 rounded-full bg-foreground",
              activeCount > 0 && "s02-breathe",
            )}
          />
          <span className="font-normal text-foreground">
            {activeCount} running now
          </span>
        </span>
        <CaretDown
          size={13}
          weight="light"
          className={cn(
            "text-muted-foreground transition-transform duration-200",
            open && "rotate-180",
          )}
          aria-hidden
        />
      </button>

      {open ? (
        <ul className="s02-pop-in grid gap-1.5 rounded-2xl bg-card p-2 shadow-[var(--shadow-modal)]">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between gap-2 rounded-xl bg-muted/40 px-3 py-2"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-normal text-foreground">{task.agent}</p>
                <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                  {task.waitingOnUser ? "NEEDS YOU · " : ""}
                  {task.step}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <Button
                  size="icon-xs"
                  variant="ghost"
                  aria-label={task.paused ? `Resume ${task.agent}` : `Pause ${task.agent}`}
                  onClick={() =>
                    setTasks((prev) =>
                      prev.map((t) =>
                        t.id === task.id ? { ...t, paused: !t.paused } : t,
                      ),
                    )
                  }
                >
                  {task.paused ? <Play size={12} weight="light" /> : <Pause size={12} weight="light" />}
                </Button>
                <Button
                  size="xs"
                  variant={task.waitingOnUser ? "default" : "secondary"}
                  onClick={() => onOpen?.(task.id)}
                >
                  Open
                </Button>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export { RunningNow }
export type { RunningTask }
