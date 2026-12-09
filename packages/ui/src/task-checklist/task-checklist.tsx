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
    return <Spinner className="size-4 shrink-0" aria-label={`${step.label} running`} />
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
      className="shrink-0 disabled:cursor-default disabled:opacity-100"
    />
  )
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
  const percent = steps.length > 0 ? (done / steps.length) * 100 : 0

  const body = (
    <>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 truncate text-sm font-normal text-foreground">
          {title}
        </p>
        <Badge variant="outline" className="font-dotmatrix text-[0.65rem] tabular-nums">
          {done} / {steps.length}
        </Badge>
      </div>

      <Progress value={percent} aria-label={`${title}: ${done} of ${steps.length} steps done`} />

      <ol className="grid gap-2.5">
        {steps.map((step, index) => (
          <li key={`${step.label}-${index}`} className="flex items-center gap-2.5">
            <StepGlyph step={step} index={index} onToggle={onStepToggle} />
            {/* Done steps stay readable: muted tone + the checked box carry
                the state — no strikethrough, which reads as disabled text. */}
            <span
              className={cn(
                "min-w-0 flex-1 truncate text-sm transition-[color,opacity] duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
                step.state === "done" || step.state === "pending"
                  ? "font-normal text-muted-foreground"
                  : "font-normal text-foreground",
              )}
            >
              {step.label}
            </span>
            {step.detail ? (
              <span className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground">
                {step.detail}
              </span>
            ) : null}
            <span className="sr-only">({step.state})</span>
          </li>
        ))}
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
