import { CheckCircle, Hand } from "@phosphor-icons/react"

import { AgentMark, AgentSurface, AgentSurfaceHeader } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { humanInTheLoopVariants } from "./human-in-the-loop.variants"
import type { HumanInTheLoopProps, HumanTaskPriority } from "./human-in-the-loop.types"

const PRIORITY_BADGE: Record<HumanTaskPriority, { variant: "destructive" | "secondary" | "outline" | "ghost"; label: string }> = {
  urgent: { variant: "destructive", label: "URGENT" },
  high: { variant: "secondary", label: "HIGH" },
  normal: { variant: "outline", label: "NORMAL" },
  low: { variant: "ghost", label: "LOW" },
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
  return (
    <AgentSurface data-slot="human-in-the-loop" aria-label={title} className={cn(humanInTheLoopVariants({ density }), className)}>
      <AgentSurfaceHeader
        icon={<Hand size={16} weight="light" aria-hidden className="text-foreground" />}
        title={title}
        subtitle={subtitle}
        right={
          <Badge variant={tasks.length > 0 ? "secondary" : "outline"} className="font-dotmatrix text-[0.65rem]">
            {tasks.length} WAITING
          </Badge>
        }
      />
      {tasks.length === 0 ? (
        <div className="flex flex-col items-center gap-2 px-3 py-6 text-center">
          <CheckCircle size={20} weight="light" aria-hidden className="text-rx-emerald" />
          <p role="status" className="text-sm font-normal text-foreground">All caught up</p>
          <p className="text-xs font-normal text-muted-foreground">No tasks need your attention right now.</p>
        </div>
      ) : (
        <ul className="flex flex-col gap-2">
          {tasks.map((task) => {
            const priority = PRIORITY_BADGE[task.priority ?? "normal"]
            return (
              <li key={task.id} className="rounded-lg border border-border/35 bg-muted/30 px-3 py-2.5">
                <div className="flex items-start gap-2.5">
                  <AgentMark name={task.agent ?? task.title} size="sm" active />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-normal text-foreground">{task.title}</p>
                    {task.detail ? <p className="mt-0.5 text-xs font-normal text-muted-foreground">{task.detail}</p> : null}
                    <p className="mt-1 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                      {[task.agent, task.requestedAt].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                  <Badge variant={priority.variant} className="shrink-0 font-dotmatrix text-[0.6rem]">
                    {priority.label}
                  </Badge>
                </div>
                {(onApproveTask || onDenyTask || onEscalateTask) ? (
                  <div className="mt-2.5 flex flex-col gap-2 sm:flex-row sm:items-center">
                    {onDenyTask ? (
                      <Button variant="ghost" size="sm" aria-label={`Deny ${task.title}`} onClick={() => onDenyTask(task.id)} className="min-h-10 flex-1 sm:min-h-8">
                        Deny
                      </Button>
                    ) : null}
                    {onEscalateTask ? (
                      <Button variant="secondary" size="sm" aria-label={`Escalate ${task.title}`} onClick={() => onEscalateTask(task.id)} className="min-h-10 flex-1 sm:min-h-8">
                        Escalate
                      </Button>
                    ) : null}
                    {onApproveTask ? (
                      <Button size="sm" aria-label={`${approveLabel} ${task.title}`} onClick={() => onApproveTask(task.id)} className="min-h-10 flex-1 sm:min-h-8">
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
