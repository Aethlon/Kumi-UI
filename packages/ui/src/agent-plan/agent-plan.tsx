import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
  ArrowClockwiseIcon as ArrowClockwise,
  ArrowDownIcon as ArrowDown,
  ArrowUpIcon as ArrowUp,
  CheckIcon as Check,
  DotsSixVerticalIcon as DotsSixVertical,
  ListChecksIcon as ListChecks,
  PauseIcon as Pause,
  PlayIcon as Play,
  PlusIcon as Plus,
  TrashIcon as Trash,
  TriangleAlertIcon as Warning,
} from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { Progress } from "../progress/progress"
import { easeSnappy } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

type AgentPlanStepStatus = "pending" | "running" | "done" | "failed"

interface AgentPlanStep {
  id: string
  title: string
  status: AgentPlanStepStatus
  elapsed?: string
  tool?: string
  error?: string
}

function AgentPlan({
  steps: initialSteps,
  title = "Execution plan",
  subtitle,
  showTelemetry = true,
  onRun,
  onStepsChange,
  className,
}: {
  steps: AgentPlanStep[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  onRun?: (steps: AgentPlanStep[]) => void
  onStepsChange?: (steps: AgentPlanStep[]) => void
  className?: string
}) {
  const [steps, setSteps] = React.useState(initialSteps)
  const [newStep, setNewStep] = React.useState("")
  const [editingId, setEditingId] = React.useState<string | null>(null)
  const [running, setRunning] = React.useState(false)
  const [elapsedTenths, setElapsedTenths] = React.useState(0)
  const reduceMotion = useReducedMotion()

  const commit = (updater: (prev: AgentPlanStep[]) => AgentPlanStep[]) => {
    setSteps((prev) => {
      const next = updater(prev)
      onStepsChange?.(next)
      return next
    })
  }

  React.useEffect(() => {
    if (!running) return
    const tick = window.setInterval(() => setElapsedTenths((t) => t + 2), 200)
    const stepTimer = window.setInterval(() => {
      commit((current) => {
        const runningIdx = current.findIndex((s) => s.status === "running")
        if (runningIdx >= 0) {
          const next = current.map((s, i) =>
            i === runningIdx
              ? { ...s, status: "done" as const, elapsed: s.elapsed ?? "0.8s" }
              : s,
          )
          const nextPending = next.findIndex((s) => s.status === "pending")
          if (nextPending >= 0) {
            next[nextPending] = { ...next[nextPending], status: "running" }
          } else {
            setRunning(false)
          }
          return next
        }
        const firstPending = current.findIndex((s) => s.status === "pending")
        if (firstPending < 0) {
          setRunning(false)
          return current
        }
        return current.map((s, i) =>
          i === firstPending ? { ...s, status: "running" as const } : s,
        )
      })
    }, 650)
    return () => {
      window.clearInterval(tick)
      window.clearInterval(stepTimer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running])

  function move(idx: number, delta: number) {
    const target = idx + delta
    if (target < 0 || target >= steps.length) return
    commit((prev) => {
      const next = [...prev]
      const [item] = next.splice(idx, 1)
      next.splice(target, 0, item)
      return next
    })
  }

  function addStep(event: React.FormEvent) {
    event.preventDefault()
    const clean = newStep.trim()
    if (!clean) return
    commit((prev) => [
      ...prev,
      { id: `step-${Date.now()}`, title: clean, status: "pending" },
    ])
    setNewStep("")
  }

  function retryFrom(idx: number) {
    commit((prev) =>
      prev.map((s, i) =>
        i >= idx ? { ...s, status: "pending", elapsed: undefined, error: undefined } : s,
      ),
    )
    setRunning(true)
  }

  const doneCount = steps.filter((s) => s.status === "done").length
  const failedCount = steps.filter((s) => s.status === "failed").length
  const modeStatus = running
    ? "running"
    : failedCount > 0
      ? "failed"
      : doneCount === steps.length && steps.length > 0
        ? "done"
        : "idle"

  return (
    <AgentSurface
      data-slot="agent-plan"
      aria-label={title}
      className={cn("max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={
          <span className="grid size-7 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <ListChecks size={15} weight="light" aria-hidden />
          </span>
        }
        title={title}
        subtitle={subtitle}
        right={
          <div className="flex items-center gap-1.5">
            <AgentStatusPill status={modeStatus} />
            <Button
              size="xs"
              variant="ghost"
              onClick={() => {
                setRunning(false)
                setElapsedTenths(0)
                setSteps(initialSteps)
              }}
            >
              Reset
            </Button>
            <Button
              size="xs"
              onClick={() => {
                setRunning((v) => !v)
                onRun?.(steps)
              }}
              className="gap-1"
            >
              {running ? (
                <Pause size={11} weight="fill" aria-hidden />
              ) : (
                <Play size={11} weight="fill" aria-hidden />
              )}
              {running ? "Pause" : "Run plan"}
            </Button>
          </div>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Completed", value: `${doneCount}/${steps.length}` },
            { label: "Elapsed", value: `${(elapsedTenths / 10).toFixed(1)}s` },
            { label: "Errors", value: failedCount },
          ]}
        />
      ) : null}

      <Progress
        value={steps.length > 0 ? (doneCount / steps.length) * 100 : 0}
        aria-label={`${doneCount} of ${steps.length} steps complete`}
      />

      <ol className="grid gap-1.5">
        <AnimatePresence initial={false}>
          {steps.map((step, idx) => (
            <motion.li
              key={step.id}
              layout={!reduceMotion}
              initial={false}
              exit={reduceMotion ? undefined : { opacity: 0, height: 0, marginTop: 0 }}
              transition={easeSnappy}
              data-step-status={step.status}
              className={cn(
                "flex flex-col gap-1.5 overflow-hidden rounded-xl px-2.5 py-2 transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                step.status === "running"
                  ? "bg-muted/75 shadow-[0_0_0_1px_var(--rx-sky)]"
                  : step.status === "failed"
                    ? "bg-muted/60 shadow-[0_0_0_1px_var(--rx-rose)]"
                    : "bg-muted/35",
              )}
            >
              <div className="flex flex-wrap items-center gap-2">
                <DotsSixVertical size={13} weight="light" className="hidden shrink-0 text-muted-foreground/50 sm:block" aria-hidden />
                <span
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded font-dotmatrix text-[0.65rem] tabular-nums transition-colors duration-200 motion-reduce:transition-none",
                    step.status === "done"
                      ? "bg-rx-emerald/12 text-rx-emerald"
                      : step.status === "failed"
                        ? "bg-rx-rose/12 text-rx-rose"
                        : step.status === "running"
                          ? "bg-rx-sky/12 text-rx-sky"
                          : "bg-card text-muted-foreground",
                  )}
                >
                  {step.status === "done" ? (
                    <Check key="done" size={11} weight="bold" className="s02-check-pop" />
                  ) : step.status === "failed" ? (
                    <Warning key="failed" size={11} weight="bold" className="s02-check-pop" />
                  ) : step.status === "running" ? (
                    <span key="running" className="s02-breathe">
                      {idx + 1}
                    </span>
                  ) : (
                    idx + 1
                  )}
                </span>
                {editingId === step.id ? (
                  <Input
                    value={step.title}
                    onChange={(e) =>
                      commit((prev) =>
                        prev.map((s) =>
                          s.id === step.id ? { ...s, title: e.target.value } : s,
                        ),
                      )
                    }
                    onBlur={() => setEditingId(null)}
                    onKeyDown={(e) => e.key === "Enter" && setEditingId(null)}
                    autoFocus
                    className="s02-pop-in h-7 min-h-7 min-w-0 flex-1 text-xs motion-reduce:animate-none"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setEditingId(step.id)}
                    className={cn(
                      "min-w-0 flex-1 truncate rounded text-left text-sm font-normal transition-[color,opacity] duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:opacity-70 pointer-coarse:min-h-11 motion-reduce:transition-none",
                      step.status === "done"
                        ? "text-muted-foreground"
                        : "text-foreground",
                    )}
                  >
                    {step.title}
                  </button>
                )}

                {step.tool ? (
                  <span className="hidden rounded bg-card px-1.5 py-0.5 font-dotmatrix text-[0.6rem] text-muted-foreground sm:inline">
                    {step.tool}
                  </span>
                ) : null}

                <span className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase tabular-nums">
                  {step.elapsed ?? step.status}
                </span>

                <div className="flex items-center gap-0.5">
                  {step.status === "failed" ? (
                    <Button
                      size="xs"
                      variant="secondary"
                      aria-label={`Retry from ${step.title}`}
                      onClick={() => retryFrom(idx)}
                      className="pointer-coarse:min-h-11 gap-1 font-dotmatrix text-[0.6rem]"
                    >
                      <ArrowClockwise size={11} weight="light" />
                      Retry here
                    </Button>
                  ) : null}
                  <Button
                    size="icon-xs"
                    variant="ghost"
                    disabled={idx === 0}
                    aria-label={`Move ${step.title} up`}
                    onClick={() => move(idx, -1)}
                    className="pointer-coarse:min-h-11 pointer-coarse:min-w-11"
                  >
                    <ArrowUp size={12} weight="light" />
                  </Button>
                  <Button
                    size="icon-xs"
                    variant="ghost"
                    disabled={idx === steps.length - 1}
                    aria-label={`Move ${step.title} down`}
                    onClick={() => move(idx, 1)}
                    className="pointer-coarse:min-h-11 pointer-coarse:min-w-11"
                  >
                    <ArrowDown size={12} weight="light" />
                  </Button>
                  <Button
                    size="icon-xs"
                    variant="ghost"
                    aria-label={`Remove ${step.title}`}
                    onClick={() => commit((prev) => prev.filter((s) => s.id !== step.id))}
                    className="pointer-coarse:min-h-11 pointer-coarse:min-w-11"
                  >
                    <Trash size={12} weight="light" />
                  </Button>
                </div>
              </div>
              {step.error ? (
                <p className="pl-7 font-dotmatrix text-[0.65rem] text-muted-foreground">
                  {step.error}
                </p>
              ) : null}
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>

      <form onSubmit={addStep} className="flex min-w-0 items-center gap-2 pt-0.5">
        <Input
          value={newStep}
          onChange={(e) => setNewStep(e.target.value)}
          placeholder="Add step (click any step to rename)…"
          aria-label="Add plan step"
          className="min-w-0 flex-1"
        />
        <Button type="submit" variant="secondary" size="sm" disabled={!newStep.trim()} className="pointer-coarse:min-h-11 shrink-0 gap-1">
          <Plus size={13} weight="light" aria-hidden />
          Add
        </Button>
      </form>
    </AgentSurface>
  )
}

export { AgentPlan }
export type { AgentPlanStep, AgentPlanStepStatus }
