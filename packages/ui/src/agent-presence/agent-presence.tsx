import { statusDotVariants } from "../status-indicator/status-indicator"
import { cn } from "@kumi/utils"

import { agentPresenceVariants, type AgentPresenceVariantProps } from "./agent-presence.variants"
import type { AgentPresenceProps, AgentPresenceValue } from "./agent-presence.types"

const PRESENCE_LABEL: Record<AgentPresenceValue, string> = {
  online: "Online",
  idle: "Idle",
  busy: "Busy",
  offline: "Offline",
}

/**
 * Connectivity readout for one agent: dot + word + optional last-seen
 * detail. This is presence, not run state — use AgentStatus for
 * running/done/failed. The dot hue comes from the shared
 * status-indicator dot variants.
 */
function AgentPresence({
  presence = "online",
  label,
  detail,
  dotOnly = false,
  size = "md",
  className,
  children,
  ...props
}: AgentPresenceProps & AgentPresenceVariantProps) {
  const resolvedLabel = label ?? PRESENCE_LABEL[presence]

  return (
    <span
      data-slot="agent-presence"
      data-presence={presence}
      role="status"
      aria-label={resolvedLabel}
      className={cn(agentPresenceVariants({ presence, size }), className)}
      {...props}
    >
      <span aria-hidden className={cn(statusDotVariants({ status: presence }), "shrink-0")} />
      {!dotOnly ? (
        <span className="truncate">{resolvedLabel}</span>
      ) : (
        <span className="sr-only">{resolvedLabel}</span>
      )}
      {detail ? (
        <span className="truncate font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground">{detail}</span>
      ) : null}
      {children}
    </span>
  )
}

export { AgentPresence }
