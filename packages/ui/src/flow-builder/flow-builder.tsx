import * as React from "react"
import { useReducedMotion } from "motion/react"
import {
  GitBranchIcon as GitBranch,
  ZapIcon as Lightning,
  PlayIcon as Play,
  PlusIcon as Plus,
  SparkleIcon as Sparkle,
  XIcon as X,
} from "@kumi/icons"

import { Button } from "../button/button"
import { cn } from "@kumi/utils"

type FlowStepKind = "trigger" | "action" | "condition"

interface FlowStep {
  id: string
  label: string
  kind?: FlowStepKind
  description?: string
}

const KIND_LABEL: Record<FlowStepKind, string> = {
  trigger: "Trigger",
  action: "Action",
  condition: "Condition",
}

function KindIcon({ kind }: { kind: FlowStepKind }) {
  if (kind === "trigger") return <Lightning size={16} weight="light" />
  if (kind === "condition") return <GitBranch size={16} weight="light" />
  return <Sparkle size={16} weight="light" />
}

function FlowBuilder({
  title = "Automation flow",
  steps: controlledSteps,
  defaultSteps = [],
  onAdd,
  onRemove,
  onTestRun,
  className,
}: {
  title?: string
  /** Controlled steps. When omitted, `defaultSteps` seeds internal state. */
  steps?: FlowStep[]
  defaultSteps?: FlowStep[]
  onAdd?: (index: number, step: FlowStep) => void
  onRemove?: (id: string, index: number, step: FlowStep) => void
  onTestRun?: (steps: FlowStep[]) => void
  className?: string
}) {
  const [internalSteps, setInternalSteps] = React.useState<FlowStep[]>(defaultSteps)
  const steps = controlledSteps ?? internalSteps
  const reduceMotion = useReducedMotion()

  const [runningIndex, setRunningIndex] = React.useState(-1)
  const [isRunning, setIsRunning] = React.useState(false)
  const intervalRef = React.useRef<number | null>(null)
  const timeoutRef = React.useRef<number | null>(null)

  const clearTimers = React.useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  React.useEffect(
    () => () => {
      clearTimers()
    },
    [clearTimers],
  )

  function handleAdd(index: number) {
    const step: FlowStep = {
      id: `step-${Date.now()}-${index}`,
      label: "New action",
      kind: "action",
    }
    if (controlledSteps === undefined) {
      setInternalSteps((prev) => {
        const next = [...prev]
        next.splice(Math.min(index, next.length), 0, step)
        return next
      })
    }
    onAdd?.(index, step)
  }

  function handleRemove(step: FlowStep, index: number) {
    if (controlledSteps === undefined) {
      setInternalSteps((prev) => prev.filter((candidate) => candidate.id !== step.id))
    }
    onRemove?.(step.id, index, step)
  }

  function handleTestRun() {
    if (steps.length === 0 || isRunning) return
    clearTimers()
    onTestRun?.(steps)

    if (reduceMotion) {
      // No travelling light: land on the finished state instantly.
      setRunningIndex(steps.length)
      setIsRunning(false)
      timeoutRef.current = window.setTimeout(() => setRunningIndex(-1), 1200)
      return
    }

    setIsRunning(true)
    setRunningIndex(0)
    let current = 0
    intervalRef.current = window.setInterval(() => {
      current += 1
      if (current >= steps.length) {
        clearTimers()
        setRunningIndex(steps.length)
        setIsRunning(false)
        timeoutRef.current = window.setTimeout(() => setRunningIndex(-1), 900)
      } else {
        setRunningIndex(current)
      }
    }, 550)
  }

  const lightTop =
    runningIndex >= 0 && steps.length > 0
      ? `${((Math.min(runningIndex, steps.length - 0.5) + 0.5) / steps.length) * 100}%`
      : null

  return (
    <section
      data-slot="flow-builder"
      aria-label={title}
      className={cn(
        "flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 text-card-foreground shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="min-w-0 truncate text-base font-normal tracking-tight text-foreground">
          {title}
        </h3>
        <Button
          variant="secondary"
          size="sm"
          onClick={handleTestRun}
          disabled={isRunning || steps.length === 0}
          className="min-h-11 shrink-0"
        >
          <Play size={14} weight="light" />
          {isRunning ? "Running…" : "Test run"}
        </Button>
      </div>

      <div className="s02-list-in relative flex flex-col motion-reduce:[&>*]:animate-none motion-reduce:[&>*]:opacity-100">
        {/* Vertical rail */}
        <span
          aria-hidden
          className="absolute top-2 bottom-2 left-[21px] w-px bg-border/40"
        />
        {/* Travelling test-run light */}
        {lightTop !== null && !reduceMotion ? (
          <span
            aria-hidden
            data-slot="flow-builder-light"
            className="absolute left-[19px] z-10 size-[5px] rounded-full bg-brand transition-[top] duration-500 ease-[var(--ease-smooth)]"
            style={{ top: lightTop }}
          />
        ) : null}

        <AddRow label="Add step at the start" onAdd={() => handleAdd(0)} />

        {steps.length === 0 ? (
          <p className="py-3 pl-14 text-sm font-normal text-muted-foreground">
            No steps yet. Add the first one above.
          </p>
        ) : null}

        {steps.map((step, index) => {
          const kind = step.kind ?? "action"
          const active = isRunning && runningIndex === index
          const passed =
            runningIndex >= 0 && (runningIndex > index || runningIndex >= steps.length)
          return (
            <React.Fragment key={step.id}>
              <div
                data-slot="flow-step"
                data-kind={kind}
                data-state={active ? "running" : passed ? "passed" : "pending"}
                className={cn(
                  "group/flow-step flex items-center gap-3 rounded-xl px-1 py-1.5 transition-colors duration-200 ease-[var(--ease-snappy)]",
                  active && "bg-muted/60",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "relative z-[1] flex size-9 shrink-0 items-center justify-center rounded-lg transition-[background-color,color,box-shadow] duration-200 ease-[var(--ease-snappy)]",
                    kind === "trigger"
                      ? "bg-brand/10 text-brand"
                      : "bg-muted text-muted-foreground",
                    active && "text-brand shadow-[inset_0_0_0_1px_var(--brand)]",
                    passed && !active && "text-foreground",
                  )}
                >
                  <KindIcon kind={kind} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)]">
                    {step.label}
                  </span>
                  <span className="block truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                    {KIND_LABEL[kind].toUpperCase()}
                    {step.description ? ` · ${step.description}` : ""}
                    {active ? " · Running" : passed ? " · Passed" : ""}
                  </span>
                </span>
                <button
                  type="button"
                  aria-label={`Remove step ${step.label}`}
                  onClick={() => handleRemove(step, index)}
                  className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground outline-none transition-[color,background-color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground active:scale-95 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <X size={14} weight="light" />
                </button>
              </div>

              {kind === "condition" ? (
                <div
                  data-slot="flow-step-branch"
                  className="ml-14 grid grid-cols-2 gap-2 py-1.5 pr-1"
                >
                  <div className="flex flex-col gap-0.5 rounded-lg bg-muted/50 px-2.5 py-2">
                    <span className="font-dotmatrix text-[0.65rem] text-brand">
                      IF
                    </span>
                    <span className="truncate text-xs font-normal text-muted-foreground">
                      Condition is true — continue below
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5 rounded-lg bg-muted/50 px-2.5 py-2">
                    <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                      ELSE
                    </span>
                    <span className="truncate text-xs font-normal text-muted-foreground">
                      Skip to the next step
                    </span>
                  </div>
                </div>
              ) : null}

              <AddRow
                label={`Add step after ${step.label}`}
                onAdd={() => handleAdd(index + 1)}
              />
            </React.Fragment>
          )
        })}
      </div>
    </section>
  )
}

function AddRow({
  label,
  onAdd,
}: {
  label: string
  onAdd: () => void
}) {
  return (
    <div className="group/flow-add flex min-h-11 items-center">
      <button
        type="button"
        aria-label={label}
        onClick={onAdd}
        className={cn(
          "relative z-[1] ml-[-1px] inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-muted-foreground outline-none select-none",
          "opacity-60 transition-[opacity,background-color,color,transform] duration-200 ease-[var(--ease-snappy)]",
          "hover:text-foreground hover:opacity-100 active:scale-95 focus-visible:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50",
        )}
      >
        <span aria-hidden className="grid size-6 place-items-center rounded-full bg-muted transition-colors duration-200 ease-[var(--ease-snappy)] group-hover/flow-add:bg-accent">
          <Plus size={14} weight="light" />
        </span>
      </button>
    </div>
  )
}

export { FlowBuilder }
export type { FlowStep, FlowStepKind }
