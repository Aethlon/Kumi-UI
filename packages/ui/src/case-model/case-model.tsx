import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  CheckIcon as Check,
  FolderSimpleIcon as FolderSimple,
  PlusIcon as Plus,
} from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface CaseTask {
  id: string
  label: string
  state: "done" | "active" | "guarded"
  discretionary?: boolean
}

interface CaseStage {
  id: string
  title: string
  milestone?: string
  tasks: CaseTask[]
}

function CaseModel({
  stages: initialStages,
  title = "Adaptive case plan",
  subtitle,
  showTelemetry = true,
  className,
}: {
  stages: CaseStage[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  className?: string
}) {
  const [stages, setStages] = React.useState(initialStages)

  function toggleTask(stageId: string, taskId: string) {
    setStages((prev) =>
      prev.map((stage) =>
        stage.id !== stageId
          ? stage
          : {
              ...stage,
              tasks: stage.tasks.map((task) => {
                if (task.id !== taskId) return task
                const nextState =
                  task.state === "done"
                    ? "active"
                    : task.state === "guarded"
                      ? "active"
                      : "done"
                return { ...task, state: nextState }
              }),
            },
      ),
    )
  }

  const allTasks = stages.flatMap((s) => s.tasks)
  const doneTotal = allTasks.filter((t) => t.state === "done").length
  const guardedTotal = allTasks.filter((t) => t.state === "guarded").length

  return (
    <AgentSurface
      data-slot="case-model"
      aria-label={title}
      className={cn("max-w-2xl", className)}
    >
      <AgentSurfaceHeader
        icon={<FolderSimple size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <div className="flex items-center gap-1.5">
            <AgentStatusPill
              status={doneTotal === allTasks.length ? "done" : "running"}
              label={`CMMN · ${doneTotal}/${allTasks.length}`}
              className="transition-colors duration-200 ease-[var(--ease-snappy)]"
            />
            <Button
              size="icon-xs"
              variant="ghost"
              aria-label="Reset case"
              onClick={() => setStages(initialStages)}
              className="size-11 sm:size-6"
            >
              <ArrowCounterClockwise size={12} weight="light" />
            </Button>
          </div>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Stages", value: stages.length },
            { label: "Completed", value: `${doneTotal}/${allTasks.length}` },
            { label: "Guarded", value: guardedTotal },
          ]}
        />
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2">
        {stages.map((stage, stageIndex) => {
          const doneCount = stage.tasks.filter((t) => t.state === "done").length
          return (
            <div
              key={stage.id}
              data-stage={stage.id}
              style={{ animationDelay: `${Math.min(stageIndex * 60, 240)}ms` }}
              className="s02-reveal flex flex-col gap-2 rounded-xl bg-muted/35 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-normal text-foreground">{stage.title}</p>
                <span
                  key={doneCount}
                  className="s02-reveal inline-block font-dotmatrix text-xs text-muted-foreground tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)]"
                >
                  {doneCount}/{stage.tasks.length}
                </span>
              </div>
              <ul className="grid gap-1.5">
                {stage.tasks.map((task) => (
                  <li key={task.id}>
                    <button
                      type="button"
                      onClick={() => toggleTask(stage.id, task.id)}
                      aria-pressed={task.state === "done"}
                      className={cn(
                        "flex min-h-11 w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-9",
                        task.discretionary && "border border-dashed border-border/50",
                        task.state === "done"
                          ? "bg-muted/25 text-muted-foreground"
                          : "bg-card text-foreground shadow-[var(--shadow-surface)] hover:bg-muted/40",
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        {task.state === "done" ? (
                          <Check size={12} weight="light" className="s02-check-pop shrink-0 text-rx-emerald" aria-hidden />
                        ) : task.discretionary ? (
                          <Plus size={12} weight="light" className="shrink-0 text-muted-foreground" aria-hidden />
                        ) : (
                          <span
                            aria-hidden
                            className={cn(
                              "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)]",
                              task.state === "guarded" ? "bg-rx-amber" : "bg-brand",
                            )}
                          />
                        )}
                        <span className="truncate">{task.label}</span>
                      </span>
                      <Badge
                        variant="outline"
                        className="shrink-0 font-dotmatrix text-[0.58rem] uppercase transition-colors duration-200 ease-[var(--ease-snappy)]"
                      >
                        {task.state}
                      </Badge>
                    </button>
                  </li>
                ))}
              </ul>
              {stage.milestone ? (
                <div className="mt-auto flex items-center justify-between border-t border-border/25 pt-2 font-dotmatrix text-[0.65rem] text-muted-foreground">
                  <span>MILESTONE</span>
                  <span className="text-foreground">{stage.milestone}</span>
                </div>
              ) : null}
            </div>
          )
        })}
      </div>
    </AgentSurface>
  )
}

export { CaseModel }
export type { CaseStage, CaseTask }
