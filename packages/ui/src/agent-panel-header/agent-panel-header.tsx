import { AgentMark, AgentStatusPill, type AgentPillStatus } from "../agent-ui"
import { cn } from "@kumi/utils"

import { agentPanelHeaderVariants, type AgentPanelHeaderVariantProps } from "./agent-panel-header.variants"
import type { AgentPanelHeaderProps, AgentPanelHeaderStatus } from "./agent-panel-header.types"

const STATUS_LABEL: Record<AgentPanelHeaderStatus, string> = {
  online: "Online",
  busy: "Busy",
  running: "Running",
  idle: "Idle",
  offline: "Offline",
  paused: "Paused",
  error: "Failed",
  complete: "Done",
}

function toPillStatus(status: AgentPanelHeaderStatus): AgentPillStatus {
  if (status === "running" || status === "busy" || status === "online") return "running"
  if (status === "complete") return "done"
  if (status === "error") return "failed"
  if (status === "paused") return "paused"
  return "idle"
}

/**
 * Header for an agent panel: leading sigil/icon, title with optional
 * count and status pill, subtitle/meta telemetry, and trailing
 * badges + actions. Optionally sticks to the top of its scroll well.
 */
function AgentPanelHeader({
  title,
  subtitle,
  agentName,
  tone = "auto",
  icon,
  status,
  meta,
  count,
  actions,
  badges,
  sticky = false,
  variant,
  size = "md",
  className,
  children,
  ...props
}: AgentPanelHeaderProps & AgentPanelHeaderVariantProps) {
  return (
    <div
      data-slot="agent-panel-header"
      data-status={status}
      data-sticky={sticky || undefined}
      className={cn(agentPanelHeaderVariants({ variant, size, sticky }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        {agentName ? (
          <AgentMark name={agentName} tone={tone} size={size === "sm" ? "sm" : "md"} className="shrink-0" />
        ) : icon ? (
          <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted/60 text-muted-foreground [&>svg]:size-4">
            {icon}
          </span>
        ) : null}
        <div className="min-w-0">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="truncate text-sm font-normal text-foreground">{title}</h3>
            {count !== undefined ? (
              <span
                key={count}
                data-slot="agent-panel-header-count"
                className="s02-pop-in shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums motion-reduce:animate-none"
              >
                {count}
              </span>
            ) : null}
            {status ? (
              <span
                key={status}
                data-slot="agent-panel-header-status"
                className="s02-pop-in shrink-0 motion-reduce:animate-none"
              >
                <AgentStatusPill status={toPillStatus(status)} label={STATUS_LABEL[status]} />
              </span>
            ) : null}
          </div>
          {subtitle ? <p className="mt-0.5 truncate text-xs text-muted-foreground">{subtitle}</p> : null}
          {meta ? (
            <p className="mt-0.5 truncate font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground tabular-nums">
              {meta}
            </p>
          ) : null}
          {children}
        </div>
      </div>
      {badges || actions ? (
        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
          {badges}
          {actions}
        </div>
      ) : null}
    </div>
  )
}

export { AgentPanelHeader }
