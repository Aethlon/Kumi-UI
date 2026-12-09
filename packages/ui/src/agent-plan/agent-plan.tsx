import * as React from "react"
import { ArrowClockwise, ArrowDown, ArrowUp, Play, Plus, Trash } from "@phosphor-icons/react"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { cn } from "@kumi/utils"

type AgentPlanStepStatus = "pending" | "running" | "done" | "failed"

interface AgentPlanStep {
  id: string
  title: string
  status: AgentPlanStepStatus
  elapsed?: string
}

function AgentPlan({
  steps: initialSteps,
  title = "Agent plan",
  onRun,
  className,
}: {
  steps: AgentPlanStep[]
  title?: string
  onRun?: (steps: AgentPlanStep[]) => void
  className?: string
}) {
  const [steps, setSteps] = React.useState(initialSteps)
  const [newStep, setNewStep] = React.useState("")
  const [editingId, setEditingId] = React.useState<string | null>(null)
  const [running, setRunning] = React.useState(false)

  React.useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => {
      setSteps((current) => {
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
    return () => window.clearInterval(timer)
  }, [running])

  function move(idx: number, delta: number) {
    const target = idx + delta
    if (target < 0 || target >= steps.length) return
    setSteps((prev) => {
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
    setSteps((prev) => [
      ...prev,
      { id: `step-${Date.now()}`, title: clean, status: "pending" },
    ])
    setNewStep("")
  }

  function retryFrom(idx: number) {
    setSteps((prev) =>
      prev.map((s, i) => (i >= idx ? { ...s, status: "pending", elapsed: undefined } : s)),
    )
    setRunning(true)
  }

  return (
    <section
      data-slot="agent-plan"
      aria-label={title}
      className={cn(
        "flex w-full max-w-lg flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-micro">{title}</p>
        <div className="flex items-center gap-1.5">
          <Button
            size="xs"
            variant="secondary"
            onClick={() => {
              setSteps(initialSteps)
              setRunning(false)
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
            <Play size={12} weight="light" aria-hidden />
            {running ? "Pause" : "Run plan"}
          </Button>
        </div>
      </div>

      <ol className="grid gap-1.5">
        {steps.map((step, idx) => (
          <li
            key={step.id}
            className={cn(
              "flex flex-wrap items-center gap-2 rounded-lg px-2.5 py-2 transition-colors duration-200",
              step.status === "running"
                ? "bg-muted/75 shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_24%,transparent)]"
                : "bg-muted/35",
            )}
          >
            <span className="w-5 shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
              0{idx + 1}
            </span>
            {editingId === step.id ? (
              <Input
                value={step.title}
                onChange={(e) =>
                  setSteps((prev) =>
                    prev.map((s) =>
                      s.id === step.id ? { ...s, title: e.target.value } : s,
                    ),
                  )
                }
                onBlur={() => setEditingId(null)}
                onKeyDown={(e) => e.key === "Enter" && setEditingId(null)}
                autoFocus
                className="h-7 min-h-7 flex-1 text-xs"
              />
            ) : (
              <button
                type="button"
                onClick={() => setEditingId(step.id)}
                className={cn(
                  "min-w-0 flex-1 truncate text-left text-sm font-normal outline-none focus-visible:underline",
                  step.status === "done"
                    ? "text-muted-foreground"
                    : "text-foreground",
                )}
              >
                {step.title}
              </button>
            )}

            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase tabular-nums">
              {step.elapsed ?? step.status}
            </span>

            <div className="flex items-center gap-0.5">
              {step.status === "failed" ? (
                <Button
                  size="icon-xs"
                  variant="secondary"
                  aria-label={`Retry from ${step.title}`}
                  onClick={() => retryFrom(idx)}
                >
                  <ArrowClockwise size={12} weight="light" />
                </Button>
              ) : null}
              <Button
                size="icon-xs"
                variant="ghost"
                disabled={idx === 0}
                aria-label={`Move ${step.title} up`}
                onClick={() => move(idx, -1)}
              >
                <ArrowUp size={12} weight="light" />
              </Button>
              <Button
                size="icon-xs"
                variant="ghost"
                disabled={idx === steps.length - 1}
                aria-label={`Move ${step.title} down`}
                onClick={() => move(idx, 1)}
              >
                <ArrowDown size={12} weight="light" />
              </Button>
              <Button
                size="icon-xs"
                variant="ghost"
                aria-label={`Remove ${step.title}`}
                onClick={() => setSteps((prev) => prev.filter((s) => s.id !== step.id))}
              >
                <Trash size={12} weight="light" />
              </Button>
            </div>
          </li>
        ))}
      </ol>

      <form onSubmit={addStep} className="flex items-center gap-2">
        <Input
          value={newStep}
          onChange={(e) => setNewStep(e.target.value)}
          placeholder="Add step…"
          aria-label="Add plan step"
          className="flex-1"
        />
        <Button type="submit" variant="secondary" size="sm" disabled={!newStep.trim()} className="gap-1">
          <Plus size={13} weight="light" aria-hidden />
          Add
        </Button>
      </form>
    </section>
  )
}

export { AgentPlan }
export type { AgentPlanStep, AgentPlanStepStatus }
