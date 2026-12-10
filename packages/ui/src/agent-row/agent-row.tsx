import { AgentMark, AgentStatusPill, type AgentPillStatus } from "../agent-ui"
import { cn } from "@kumi/utils"

import { agentRowMainVariants, agentRowVariants, type AgentRowVariantProps } from "./agent-row.variants"
import type { AgentRowProps, AgentRowStatus } from "./agent-row.types"

const STATUS_LABEL: Record<AgentRowStatus, string> = {
  online: "Online",
  busy: "Busy",
  running: "Running",
  idle: "Idle",
  offline: "Offline",
  paused: "Paused",
  error: "Failed",
  complete: "Done",
}

function toPillStatus(status: AgentRowStatus): AgentPillStatus {
  if (status === "running" || status === "busy" || status === "online") return "running"
  if (status === "complete") return "done"
  if (status === "error") return "failed"
  if (status === "paused") return "paused"
  return "idle"
}

/**
 * One dense agent row: sigil, name/role, task (hidden on small
 * screens), dotmatrix meta, status pill and trailing actions. The
 * main body is a native button when `onSelect` is provided; actions
 * always sit outside it so controls never nest inside a button.
 */
function AgentRow({
  name,
  role,
  task,
  meta,
  model,
  status = "idle",
  tone = "auto",
  selected = false,
  onSelect,
  actions,
  variant,
  size = "md",
  state,
  className,
  children,
  ...props
}: AgentRowProps & AgentRowVariantProps) {
  const resolvedState = state ?? (selected ? "selected" : "default")
  const isSelected = resolvedState === "selected"
  const markSize = size === "sm" ? "sm" : size === "lg" ? "lg" : "md"
  const interactive = Boolean(onSelect)

  const body = (
    <>
      <AgentMark name={name} tone={tone} size={markSize} active={status === "running"} className="shrink-0" />
      <span className="flex min-w-0 flex-1 flex-col justify-center gap-px">
        <span className="flex min-w-0 items-baseline gap-2">
          <span className="truncate font-normal text-foreground">{name}</span>
          {role ? <span className="hidden truncate text-xs text-muted-foreground min-[420px]:inline">{role}</span> : null}
          {model ? (
            <span className="hidden shrink-0 font-dotmatrix text-[0.6rem] tracking-wide text-muted-foreground lg:inline">
              {model}
            </span>
          ) : null}
        </span>
        {task || children ? (
          <span className="truncate text-xs text-muted-foreground">
            {task ?? null}
            {children}
          </span>
        ) : null}
      </span>
    </>
  )

  return (
    <div
      data-slot="agent-row"
      data-status={status}
      data-selected={isSelected || undefined}
      className={cn(agentRowVariants({ variant, size, state: resolvedState }), className)}
      {...props}
    >
      {onSelect ? (
        <button
          type="button"
          data-slot="agent-row-main"
          aria-current={isSelected || undefined}
          aria-label={name}
          onClick={onSelect}
          className={agentRowMainVariants({ interactive })}
        >
          {body}
        </button>
      ) : (
        <div data-slot="agent-row-main" className={agentRowMainVariants({ interactive: false })}>
          {body}
        </div>
      )}
      {meta ? (
        <span className="hidden shrink-0 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground tabular-nums md:inline">
          {meta}
        </span>
      ) : null}
      <span
        key={status}
        className="inline-flex shrink-0 animate-[s02-fade-in_200ms_var(--ease-snappy)] motion-reduce:animate-none"
      >
        <AgentStatusPill status={toPillStatus(status)} label={STATUS_LABEL[status]} />
      </span>
      {actions ? <div className="flex shrink-0 items-center gap-1">{actions}</div> : null}
    </div>
  )
}

export { AgentRow }
