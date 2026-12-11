import * as React from "react"
import { ChevronDownIcon as CaretDown, PauseIcon as Pause, PlayIcon as Play } from "@kumi/icons"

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

function StepRing({ done = 2, total = 4, paused = false }: { done?: number; total?: number; paused?: boolean }) {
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
        stroke={paused ? "var(--muted-foreground)" : "var(--brand)"}
        strokeWidth="2"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - ratio)}
        strokeLinecap="round"
        className="transition-[stroke-dashoffset,stroke] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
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
  const panelId = React.useId()

  const activeCount = tasks.filter((t) => !t.paused).length
  const needsCount = tasks.filter((t) => t.waitingOnUser).length

  return (
    <div
      data-slot="running-now"
      data-open={open ? "" : undefined}
      className={cn("flex w-full max-w-md min-w-0 flex-col gap-2", className)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-10 w-full items-center justify-between gap-2 rounded-xl bg-card px-3.5 py-2 text-xs shadow-[var(--shadow-card)] transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/65 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.995] active:bg-muted/80 max-sm:min-h-11"
      >
        <span className="flex min-w-0 items-center gap-2 font-dotmatrix tabular-nums">
          <span
            aria-hidden
            className={cn(
              "size-2 shrink-0 rounded-full transition-colors duration-200",
              activeCount > 0 ? "s02-breathe bg-rx-sky" : "bg-muted-foreground/60",
            )}
          />
          <span className="truncate text-foreground">
            <span
              key={activeCount}
              className="inline-block motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
            >
              {activeCount}
            </span>{" "}
            {labels?.running ?? "running"}
          </span>
          {needsCount > 0 ? (
            <span
              key={needsCount}
              className="shrink-0 rounded bg-rx-amber/15 px-1.5 py-0.5 text-[0.6rem] text-rx-amber ring-1 ring-rx-amber/25 motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
            >
              {needsCount} {labels?.needsYou ?? "needs you"}
            </span>
          ) : null}
        </span>
        <CaretDown
          size={13}
          weight="light"
          className={cn(
            "shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            open && "rotate-180",
          )}
          aria-hidden
        />
      </button>

      {/* Inline panel: grid-rows reveal keeps the exit animated, inert while
          collapsed so the hidden tasks never take focus. */}
      <div
        id={panelId}
        data-slot="running-now-panel"
        data-open={open ? "" : undefined}
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className={cn(
              "flex flex-col gap-1.5 rounded-2xl bg-card p-2.5 shadow-[var(--shadow-modal)]",
              open && "motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none",
            )}
          >
            <div className="flex items-center justify-between px-1.5 py-1">
              <p className="text-micro">{labels?.title ?? "Background tasks"}</p>
              <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                {tasks.length}
              </span>
            </div>
            <ul className="grid max-h-[min(50dvh,22rem)] gap-1.5 overflow-y-auto overscroll-contain [scrollbar-width:thin]">
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className="flex items-center justify-between gap-2.5 rounded-xl bg-muted/40 px-3 py-2 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                >
                  <StepRing done={task.doneSteps ?? 2} total={task.totalSteps ?? 4} paused={task.paused} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <AgentMark name={task.agent} size="sm" active={!task.paused} />
                      <p className="truncate text-xs font-normal text-foreground">{task.agent}</p>
                      {task.waitingOnUser ? (
                        <AgentStatusPill
                          status="waiting"
                          label={labels?.needsYou ?? "Needs you"}
                          className="px-1.5 py-0.5 text-[0.55rem] motion-safe:animate-[s02-item-in_220ms_var(--ease-snappy)_both] motion-reduce:animate-none"
                        />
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
                      className="max-sm:min-h-11 max-sm:min-w-11"
                    >
                      <span
                        key={task.paused ? "resume" : "pause"}
                        className="inline-flex motion-safe:animate-[s02-check-pop_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"
                      >
                        {task.paused ? <Play size={12} weight="light" /> : <Pause size={12} weight="light" />}
                      </span>
                    </Button>
                    <Button
                      size="xs"
                      variant={task.waitingOnUser ? "default" : "secondary"}
                      onClick={() => onOpen?.(task.id)}
                      className="max-sm:min-h-11"
                    >
                      {labels?.open ?? "Open"}
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export { RunningNow }
export type { RunningNowLabels, RunningTask }
