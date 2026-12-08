import { Progress } from "../progress/progress"
import { StatusIndicator, type Status } from "../status-indicator/status-indicator"
import { cn } from "@kumi/utils"

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function AgentCard({
  name,
  role,
  status = "idle",
  task,
  progress,
  meta,
  className,
}: {
  name: string
  role?: string
  status?: Status
  task?: string
  progress?: number
  meta?: string
  className?: string
}) {
  return (
    <div
      data-slot="agent-card"
      className={cn(
        "flex w-full max-w-sm flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-200 ease-[var(--ease-snappy)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-modal)]",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted font-dotmatrix text-sm text-foreground ring-2 ring-brand/20"
        >
          {initials(name)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-normal text-foreground">{name}</p>
          {role ? (
            <p className="truncate text-xs font-normal text-muted-foreground">{role}</p>
          ) : null}
        </div>
        <StatusIndicator status={status} />
      </div>
      {task ? (
        <p className="text-sm font-normal text-muted-foreground">{task}</p>
      ) : null}
      {progress !== undefined ? <Progress value={progress} /> : null}
      {meta ? (
        <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">{meta}</p>
      ) : null}
    </div>
  )
}

export { AgentCard }
