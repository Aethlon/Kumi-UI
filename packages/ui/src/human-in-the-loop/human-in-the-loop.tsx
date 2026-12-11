import { useEffect, useRef, useState } from "react"
import { CircleCheckIcon as CheckCircle, HandIcon as Hand } from "@kumi/icons"

import { AgentMark, AgentSurface, AgentSurfaceHeader } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { humanInTheLoopVariants } from "./human-in-the-loop.variants"
import type { HumanInTheLoopProps, HumanTaskItem, HumanTaskPriority } from "./human-in-the-loop.types"

const PRIORITY_BADGE: Record<HumanTaskPriority, { variant: "destructive" | "secondary" | "outline" | "ghost"; label: string; tone: string }> = {
  urgent: { variant: "destructive", label: "URGENT", tone: "bg-rx-rose/10 text-rx-rose" },
  high: { variant: "secondary", label: "HIGH", tone: "bg-rx-amber/10 text-rx-amber" },
  normal: { variant: "outline", label: "NORMAL", tone: "bg-rx-sky/10 text-rx-sky" },
  low: { variant: "ghost", label: "LOW", tone: "" },
}

/* Keep resolved rows mounted for one exit tween so the list never snaps.
   Reduced motion skips the presence window entirely. */
const EXIT_MS = 180

function useLeavingTasks(tasks: HumanTaskItem[]) {
  const [leaving, setLeaving] = useState<HumanTaskItem[]>([])
  const previous = useRef(tasks)

  useEffect(() => {
    const nextIds = new Set(tasks.map((task) => task.id))
    const removed = previous.current.filter((task) => !nextIds.has(task.id))
    previous.current = tasks
    if (removed.length === 0) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    setLeaving((current) => [
      ...current,
      ...removed.filter((task) => !current.some((held) => held.id === task.id)),
    ])
  }, [tasks])

  /* Clear the exit window on its own clock, so unrelated re-renders of the
     list can never cancel it. */
  useEffect(() => {
    if (leaving.length === 0) return
    const timer = window.setTimeout(() => setLeaving([]), EXIT_MS)
    return () => window.clearTimeout(timer)
  }, [leaving])

  return leaving
}

function HumanInTheLoop({
  tasks,
  title = "Needs your attention",
  subtitle,
  onApproveTask,
  onDenyTask,
  onEscalateTask,
  approveLabel = "Approve",
  density = "comfortable",
  className,
}: HumanInTheLoopProps) {
  const leaving = useLeavingTasks(tasks)
  const rows = [
    ...tasks.map((task) => ({ task, leaving: false })),
    ...leaving.map((task) => ({ task, leaving: true })),
  ]

  return (
    <AgentSurface data-slot="human-in-the-loop" aria-label={title} className={cn(humanInTheLoopVariants({ density }), className)}>
      <AgentSurfaceHeader
        icon={<Hand size={16} weight="light" aria-hidden className="text-foreground" />}
        title={title}
        subtitle={subtitle}
        right={
          <Badge variant={tasks.length > 0 ? "secondary" : "outline"} className="font-dotmatrix text-[0.65rem]">
            <span key={tasks.length} className="s02-pop-in motion-reduce:animate-none">
              {tasks.length} WAITING
            </span>
          </Badge>
        }
      />
      {rows.length === 0 ? (
        <div className="s02-pop-in flex flex-col items-center gap-2 px-3 py-6 text-center motion-reduce:animate-none">
          <CheckCircle size={20} weight="light" aria-hidden className="text-rx-emerald" />
          <p role="status" className="text-sm font-normal text-foreground">All caught up</p>
          <p className="text-xs font-normal text-muted-foreground">No tasks need your attention right now.</p>
        </div>
      ) : (
        <ul className="s02-list-in flex flex-col gap-2">
          {rows.map(({ task, leaving: isLeaving }) => {
            const priority = PRIORITY_BADGE[task.priority ?? "normal"]
            return (
              <li
                key={task.id}
                data-leaving={isLeaving || undefined}
                className={cn(
                  "rounded-lg border border-border/35 bg-muted/30 px-3 py-2.5 transition-[background-color,border-color,opacity,transform] duration-150 ease-[var(--ease-snappy)] hover:border-border/60 hover:bg-muted/45 motion-reduce:transition-none",
                  isLeaving && "s02-pop-out pointer-events-none opacity-60 motion-reduce:animate-none",
                )}
              >
                <div className="flex items-start gap-2.5">
                  <AgentMark name={task.agent ?? task.title} size="sm" active />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-normal text-foreground">{task.title}</p>
                    {task.detail ? <p className="mt-0.5 text-xs font-normal text-muted-foreground">{task.detail}</p> : null}
                    <p className="mt-1 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                      {[task.agent, task.requestedAt].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                  <Badge
                    variant={priority.variant}
                    className={cn("shrink-0 font-dotmatrix text-[0.6rem] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", priority.tone)}
                  >
                    {priority.label}
                  </Badge>
                </div>
                {!isLeaving && (onApproveTask || onDenyTask || onEscalateTask) ? (
                  <div className="mt-2.5 flex flex-col gap-2 sm:flex-row sm:items-center">
                    {onDenyTask ? (
                      <Button variant="ghost" size="sm" aria-label={`Deny ${task.title}`} onClick={() => onDenyTask(task.id)} className="min-h-11 flex-1 sm:min-h-8">
                        Deny
                      </Button>
                    ) : null}
                    {onEscalateTask ? (
                      <Button variant="secondary" size="sm" aria-label={`Escalate ${task.title}`} onClick={() => onEscalateTask(task.id)} className="min-h-11 flex-1 sm:min-h-8">
                        Escalate
                      </Button>
                    ) : null}
                    {onApproveTask ? (
                      <Button size="sm" aria-label={`${approveLabel} ${task.title}`} onClick={() => onApproveTask(task.id)} className="min-h-11 flex-1 sm:min-h-8">
                        {approveLabel}
                      </Button>
                    ) : null}
                  </div>
                ) : null}
              </li>
            )
          })}
        </ul>
      )}
    </AgentSurface>
  )
}

export { HumanInTheLoop }
