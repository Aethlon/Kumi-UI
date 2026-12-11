import { Badge } from "../badge/badge"
import { Card, CardContent } from "../card/card"
import { Checkbox } from "../checkbox/checkbox"
import { Progress } from "../progress/progress"
import { Spinner } from "../spinner/spinner"
import { StatusIndicator } from "../status-indicator/status-indicator"
import { cn } from "@kumi/utils"

type TaskState = "done" | "running" | "pending" | "blocked"

interface TaskStep {
  label: string
  state: TaskState
  detail?: string
}

/* Keyed counters remount on change so the delta settles in with a 240ms eased
   tween; reduced motion collapses the animation to the final value. */
const ROLL =
  "inline-block tabular-nums motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"

type Aggregate = TaskState

/* Aggregate tone lives on the count badge and dot; the state word is printed
   for assistive tech and the dot is decorative support. */
const AGGREGATE_TONE: Record<Aggregate, string> = {
  blocked: "border-rx-amber/40 text-rx-amber",
  running: "border-rx-sky/40 text-rx-sky",
  done: "border-rx-emerald/40 text-rx-emerald",
  pending: "text-muted-foreground",
}

const AGGREGATE_DOT: Record<Aggregate, string> = {
  blocked: "bg-rx-amber",
  running: "bg-rx-sky s02-breathe",
  done: "bg-rx-emerald",
  pending: "bg-muted-foreground/50",
}

/* Done/pending steps are a Checkbox, running is the Spinner, blocked is the
   error StatusIndicator — the same primitives used elsewhere for those states.
   Without `onStepToggle` the boxes stay read-only (disabled, not dimmed). */
function StepGlyph({
  step,
  index,
  onToggle,
}: {
  step: TaskStep
  index: number
  onToggle?: (index: number, done: boolean) => void
}) {
  if (step.state === "running") {
    return <Spinner className="size-4 shrink-0 text-rx-sky" aria-label={`${step.label} running`} />
  }
  if (step.state === "blocked") {
    return (
      <StatusIndicator
        status="error"
        label={`${step.label} blocked`}
        showLabel={false}
        className="flex size-4 shrink-0 items-center justify-center"
      />
    )
  }
  return (
    <Checkbox
      checked={step.state === "done"}
      disabled={!onToggle}
      aria-label={step.label}
      onCheckedChange={(checked) => onToggle?.(index, checked === true)}
      className="shrink-0 after:-inset-3.5 disabled:cursor-default disabled:opacity-100"
    />
  )
}

const AGGREGATE_LABEL: Record<Aggregate, string> = {
  blocked: "Blocked",
  running: "Running",
  done: "Complete",
  pending: "Queued",
}

function TaskChecklist({
  title = "Execution plan",
  steps,
  onStepToggle,
  variant = "card",
  className,
}: {
  title?: string
  steps: TaskStep[]
  /** Makes each done/pending step toggleable (controlled by the caller). */
  onStepToggle?: (index: number, done: boolean) => void
  /** "plain" drops the Card chrome for embedding inside another surface. */
  variant?: "card" | "plain"
  className?: string
}) {
  const done = steps.filter((step) => step.state === "done").length
  const running = steps.filter((step) => step.state === "running").length
  const percent = steps.length > 0 ? Math.round((done / steps.length) * 100) : 0
  const aggregate: Aggregate = steps.some((step) => step.state === "blocked")
    ? "blocked"
    : running > 0
      ? "running"
      : steps.length > 0 && done === steps.length
        ? "done"
        : "pending"

  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-dotmatrix text-[0.6rem] tracking-wider text-muted-foreground uppercase">
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden
                className={cn("size-1.5 shrink-0 rounded-full", AGGREGATE_DOT[aggregate])}
              />
              <span>{AGGREGATE_LABEL[aggregate]}</span>
            </span>
            <span aria-hidden>·</span>
            <span className="tabular-nums">
              {running > 0 ? `${running} running` : `${done} done`}
            </span>
            <span aria-hidden>·</span>
            <span className="tabular-nums">
              {`step ${Math.min(steps.length, done + running + 1)}/${steps.length}`}
            </span>
          </p>
        </div>
        <Badge
          variant="outline"
          className={cn(
            "shrink-0 gap-1.5 font-dotmatrix text-[0.65rem] tabular-nums transition-colors duration-200 motion-reduce:transition-none",
            AGGREGATE_TONE[aggregate],
          )}
          aria-live="polite"
        >
          <span
            aria-hidden
            className={cn("size-1.5 shrink-0 rounded-full", AGGREGATE_DOT[aggregate])}
          />
          <span key={`${done}-${steps.length}`} className={ROLL}>
            {done} / {steps.length}
          </span>
          <span className="sr-only">{aggregate}</span>
        </Badge>
      </div>

      <Progress
        value={percent}
        aria-label={`${title}: ${done} of ${steps.length} steps done`}
        className="gap-0 [&_[data-slot=progress-indicator]]:bg-brand"
      />

      {/* Compact timeline: a continuous rail with a state glyph per step, the
          running step lifted onto its own surface, durations right-aligned in
          dotmatrix. */}
      <ol className="s02-list-in grid">
        {steps.map((step, index) => {
          const toggleable =
            Boolean(onStepToggle) && (step.state === "done" || step.state === "pending")
          const isRunning = step.state === "running"
          const isLast = index === steps.length - 1
          return (
            <li
              key={`${step.label}-${index}`}
              data-step-state={step.state}
              className={cn(
                "relative -mx-1.5 flex min-h-11 items-stretch gap-3 rounded-lg px-1.5 py-1 transition-[background-color,box-shadow,opacity] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
                toggleable && "hover:bg-muted/45 active:bg-muted/65",
                isRunning && "bg-rx-sky/[0.05] ring-1 ring-rx-sky/20 ring-inset",
              )}
            >
              <div className="relative flex w-4 shrink-0 justify-center pt-1.5">
                {!isLast ? (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-6 -bottom-1.5 w-px",
                      step.state === "done" ? "bg-rx-emerald/30" : "bg-border/40",
                    )}
                  />
                ) : null}
                <span className="relative z-10">
                  <StepGlyph step={step} index={index} onToggle={onStepToggle} />
                </span>
              </div>
              <div className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 py-1">
                <span
                  className={cn(
                    "min-w-0 flex-1 truncate text-sm transition-[color,opacity] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    isRunning
                      ? "font-normal text-foreground"
                      : step.state === "blocked"
                        ? "font-normal text-rx-amber"
                        : "font-normal text-muted-foreground",
                  )}
                >
                  {step.label}
                </span>
                <span className="shrink-0 font-dotmatrix text-[0.65rem] whitespace-nowrap text-muted-foreground tabular-nums">
                  {step.detail ?? (isRunning ? "running" : "")}
                </span>
                <span className="sr-only">({step.state})</span>
              </div>
            </li>
          )
        })}
      </ol>
    </>
  )

  if (variant === "plain") {
    return (
      <div data-slot="task-checklist" className={cn("flex w-full min-w-0 flex-col gap-3", className)}>
        {body}
      </div>
    )
  }

  return (
    <Card data-slot="task-checklist" size="sm" className={cn("w-full max-w-md", className)}>
      <CardContent className="flex flex-col gap-3">{body}</CardContent>
    </Card>
  )
}

export { TaskChecklist }
export type { TaskStep, TaskState }
