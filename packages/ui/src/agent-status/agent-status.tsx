import { AgentStatusPill, type AgentPillStatus } from "../agent-ui"
import { StatusIndicator } from "../status-indicator/status-indicator"
import { cn } from "@kumi/utils"

import { agentStatusVariants, type AgentStatusVariantProps } from "./agent-status.variants"
import type { AgentStatusProps, AgentStatusValue } from "./agent-status.types"

const STATUS_LABEL: Record<AgentStatusValue, string> = {
  online: "Online",
  busy: "Busy",
  running: "Running",
  idle: "Idle",
  offline: "Offline",
  paused: "Paused",
  error: "Failed",
  complete: "Done",
}

function toPillStatus(status: AgentStatusValue): AgentPillStatus {
  if (status === "running" || status === "busy" || status === "online") return "running"
  if (status === "complete") return "done"
  if (status === "error") return "failed"
  if (status === "paused") return "paused"
  return "idle"
}

/**
 * Run-state readout for one agent in three densities: a status pill
 * (default), a bare dot, or an inline dot + label. Delegates hues and
 * labels to the shared StatusIndicator / AgentStatusPill primitives.
 */
function AgentStatus({
  status = "idle",
  label,
  display = "pill",
  size = "md",
  className,
  children,
  ...props
}: AgentStatusProps & AgentStatusVariantProps) {
  const resolvedLabel = label ?? STATUS_LABEL[status]
  const resolvedDisplay = display ?? "pill"

  if (resolvedDisplay === "dot" || resolvedDisplay === "inline") {
    return (
      <span
        data-slot="agent-status"
        data-status={status}
        data-display={resolvedDisplay}
        className={cn("inline-flex shrink-0 items-center gap-2", className)}
        {...props}
      >
        <StatusIndicator
          status={status}
          label={resolvedLabel}
          showLabel={resolvedDisplay === "inline"}
          className={agentStatusVariants({ display: resolvedDisplay, size })}
        />
        {children}
      </span>
    )
  }

  return (
    <span
      data-slot="agent-status"
      data-status={status}
      data-display="pill"
      role="status"
      aria-label={resolvedLabel}
      className={cn(agentStatusVariants({ display: "pill", size }), className)}
      {...props}
    >
      <AgentStatusPill status={toPillStatus(status)} label={resolvedLabel} />
      {children}
    </span>
  )
}

export { AgentStatus }
