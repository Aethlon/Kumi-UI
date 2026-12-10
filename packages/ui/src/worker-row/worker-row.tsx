import { cn } from "@kumi/utils"

import { AgentMark } from "../agent-ui"
import { WorkerStatus } from "../worker-status/worker-status"
import type { WorkerRowProps } from "./worker-row.types"
import { workerRowVariants, type WorkerRowVariantProps } from "./worker-row.variants"

function clampPct(value: number) {
  return Math.max(0, Math.min(100, value))
}

function WorkerRow({
  name,
  role,
  task,
  status = "idle",
  progress,
  meta,
  selected = false,
  onSelect,
  disabled,
  variant,
  size,
  className,
  ...props
}: WorkerRowProps & WorkerRowVariantProps) {
  const clickable = Boolean(onSelect)
  const pct = progress === undefined ? undefined : Math.round(clampPct(progress))
  const classes = cn(workerRowVariants({ variant, size }), className)

  const body = (
    <>
      <AgentMark name={name} size="sm" active={status === "running"} />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex min-w-0 items-baseline gap-2">
          <span className="truncate text-sm font-normal text-foreground">{name}</span>
          {role ? (
            <span className="truncate text-xs font-normal text-muted-foreground">{role}</span>
          ) : null}
        </span>
        {task || meta ? (
          <span className="flex min-w-0 items-baseline justify-between gap-2">
            <span className="truncate font-dotmatrix text-[0.68rem] text-muted-foreground">
              {task}
            </span>
            {meta ? (
              <span className="shrink-0 font-dotmatrix text-[0.68rem] text-muted-foreground tabular-nums">
                {meta}
              </span>
            ) : null}
          </span>
        ) : null}
        {pct !== undefined ? (
          <span className="flex items-center gap-2">
            <span
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
              aria-label={`${name} progress`}
              className="h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-muted"
            >
              <span
                className={cn(
                  "block h-full rounded-full transition-[width,background-color] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                  status === "failed" ? "bg-rx-rose" : status === "paused" ? "bg-muted-foreground/60" : "bg-brand",
                )}
                style={{ width: `${pct}%` }}
              />
            </span>
            <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              <span
                key={pct}
                className="inline-block animate-[s02-item-in_0.24s_var(--ease-snappy)_both] motion-reduce:animate-none"
              >
                {pct}%
              </span>
            </span>
          </span>
        ) : null}
      </span>
      <WorkerStatus
        status={status}
        appearance="plain"
        className="transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
      />
    </>
  )

  if (clickable) {
    return (
      <button
        type="button"
        data-slot="worker-row"
        data-selected={selected || undefined}
        data-interactive=""
        aria-current={selected || undefined}
        aria-label={name}
        disabled={disabled}
        onClick={() => onSelect?.(name)}
        className={cn(classes, "cursor-pointer active:scale-[0.995] disabled:pointer-events-none disabled:opacity-50")}
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {body}
      </button>
    )
  }

  return (
    <div
      data-slot="worker-row"
      data-selected={selected || undefined}
      aria-label={name}
      className={classes}
      {...props}
    >
      {body}
    </div>
  )
}

export { WorkerRow }
