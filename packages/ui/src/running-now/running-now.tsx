import * as React from "react"
import { CaretDown, Pause, Play } from "@phosphor-icons/react"

import { AgentMark, AgentStatusPill } from "../agent-ui"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface RunningTask {
  id: string
  agent: string
  step: string
  doneSteps?: number
  totalSteps?: number
  waitingOnUser?: boolean
  paused?: boolean
}

interface RunningNowLabels {
  title?: string
  running?: string
  needsYou?: string
  open?: string
}

function StepRing({ done = 2, total = 4 }: { done?: number; total?: number }) {
  const ratio = total > 0 ? Math.min(1, Math.max(0, done / total)) : 0
  const r = 8
  const c = 2 * Math.PI * r
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" className="shrink-0 -rotate-90" aria-hidden>
      <circle cx="11" cy="11" r={r} fill="none" stroke="var(--border)" strokeOpacity={0.35} strokeWidth="2" />
      <circle
        cx="11"
        cy="11"
        r={r}
        fill="none"
        stroke="var(--foreground)"
        strokeWidth="2"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - ratio)}
        strokeLinecap="round"
        className="transition-[stroke-dashoffset] duration-300 ease-[var(--ease-smooth)]"
      />
    </svg>
  )
}

function RunningNow({
  tasks: initialTasks,
  defaultOpen = true,
  labels,
  onOpen,
  className,
}: {
  tasks: RunningTask[]
  defaultOpen?: boolean
  labels?: RunningNowLabels
  onOpen?: (id: string) => void
  className?: string
}) {
  const [open, setOpen] = React.useState(defaultOpen)
  const [tasks, setTasks] = React.useState(initialTasks)

  const activeCount = tasks.filter((t) => !t.paused).length
  const needsCount = tasks.filter((t) => t.waitingOnUser).length

  return (
    <div
      data-slot="running-now"
      className={cn("flex w-full max-w-md flex-col gap-2", className)}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-10 w-full items-center justify-between gap-2 rounded-xl bg-card px-3.5 py-2 text-xs shadow-[var(--shadow-card)] transition-colors hover:bg-muted/65 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <span className="flex items-center gap-2 font-dotmatrix tabular-nums">
          <span
            aria-hidden
            className={cn(
              "size-2 rounded-full bg-foreground",
              activeCount > 0 && "s02-breathe",
            )}
          />
          <span className="text-foreground">
            {activeCount} {labels?.running ?? "running"}
          </span>
          {needsCount > 0 ? (
            <span className="rounded bg-foreground px-1.5 py-0.5 text-[0.6rem] text-background">
              {needsCount} {labels?.needsYou ?? "needs you"}
            </span>
          ) : null}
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
        <div className="s02-pop-in flex flex-col gap-1.5 rounded-2xl bg-card p-2.5 shadow-[var(--shadow-modal)]">
          <div className="flex items-center justify-between px-1.5 py-1">
            <p className="text-micro">{labels?.title ?? "Background tasks"}</p>
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              {tasks.length}
            </span>
          </div>
          <ul className="grid gap-1.5">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="flex items-center justify-between gap-2.5 rounded-xl bg-muted/40 px-3 py-2"
              >
                <StepRing done={task.doneSteps ?? 2} total={task.totalSteps ?? 4} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <AgentMark name={task.agent} size="sm" active={!task.paused} />
                    <p className="truncate text-xs font-normal text-foreground">{task.agent}</p>
                    {task.waitingOnUser ? (
                      <AgentStatusPill status="waiting" label={labels?.needsYou ?? "Needs you"} className="px-1.5 py-0.5 text-[0.55rem]" />
                    ) : null}
                  </div>
                  <p className="mt-1 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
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
                    {labels?.open ?? "Open"}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}

export { RunningNow }
export type { RunningNowLabels, RunningTask }
