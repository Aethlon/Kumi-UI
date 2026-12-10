import { AgentStatusPill, type AgentPillStatus } from "../agent-ui"
import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

import { agentBadgeVariants, type AgentBadgeVariantProps } from "./agent-badge.variants"
import type { AgentBadgeProps, AgentBadgeStatus } from "./agent-badge.types"

const STATUS_LABEL: Record<AgentBadgeStatus, string> = {
  online: "Online",
  busy: "Busy",
  running: "Running",
  idle: "Idle",
  offline: "Offline",
  paused: "Paused",
  error: "Failed",
  complete: "Done",
}

function toPillStatus(status: AgentBadgeStatus): AgentPillStatus {
  if (status === "running" || status === "busy" || status === "online") return "running"
  if (status === "complete") return "done"
  if (status === "error") return "failed"
  if (status === "paused") return "paused"
  return "idle"
}

/**
 * Compact telemetry badge for agents: a run-status pill when `status`
 * is given, otherwise a tonal dotmatrix badge for a model id or any
 * short custom label. Built on the shared Badge primitive.
 */
function AgentBadge({
  status,
  label,
  model,
  icon,
  tone = "neutral",
  size = "md",
  className,
  children,
  ...props
}: AgentBadgeProps & AgentBadgeVariantProps) {
  if (status && !label && !model) {
    return (
      <span data-slot="agent-badge" data-status={status} className={cn("inline-flex shrink-0", className)} {...props}>
        <AgentStatusPill status={toPillStatus(status)} label={STATUS_LABEL[status]} />
      </span>
    )
  }

  const text = label ?? model ?? children

  return (
    <Badge
      variant="outline"
      data-slot="agent-badge"
      data-tone={tone ?? "neutral"}
      data-status={status}
      className={cn("border-transparent", agentBadgeVariants({ tone, size }), className)}
      {...props}
    >
      {icon}
      {text}
    </Badge>
  )
}

export { AgentBadge }
