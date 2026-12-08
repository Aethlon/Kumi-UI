import { Spinner } from "@/components/ui/spinner"
import { CheckIcon, OctagonXIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

type TaskState = "done" | "running" | "pending" | "blocked"

interface TaskStep {
  label: string
  state: TaskState
  detail?: string
}

function TaskGlyph({ state }: { state: TaskState }) {
  if (state === "done")
    return (
      <span className="s02-check-pop flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand [&_svg]:size-3">
        <CheckIcon />
      </span>
    )
  if (state === "running") return <Spinner className="size-4 shrink-0" />
  if (state === "blocked") return <OctagonXIcon className="size-4 shrink-0 text-rx-rose" />
  return (
    <span
      aria-hidden
      className="size-2 shrink-0 translate-x-[3px] translate-y-[3px] rounded-full bg-muted-foreground/50"
    />
  )
}

function TaskChecklist({
  title = "Execution plan",
  steps,
  className,
}: {
  title?: string
  steps: TaskStep[]
  className?: string
}) {
  const done = steps.filter((step) => step.state === "done").length

  return (
    <div
      data-slot="task-checklist"
      className={cn(
        "flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {done} / {steps.length}
        </p>
      </div>
      <ol className="grid gap-2.5">
        {steps.map((step) => (
          <li key={step.label} className="flex items-center gap-2.5">
            <TaskGlyph state={step.state} />
            <span
              className={cn(
                "min-w-0 flex-1 truncate text-sm transition-[color,opacity] duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
                step.state === "done"
                  ? "font-normal text-muted-foreground line-through decoration-muted-foreground/50"
                  : step.state === "pending"
                    ? "font-normal text-muted-foreground"
                    : "font-normal text-foreground",
              )}
            >
              {step.label}
            </span>
            {step.detail ? (
              <span className="font-dotmatrix text-xs text-muted-foreground">
                {step.detail}
              </span>
            ) : null}
            <span className="sr-only">({step.state})</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export { TaskChecklist }
export type { TaskStep, TaskState }
