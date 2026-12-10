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
      {/* Keyed by presence so a connectivity change replays the pop; the dot
          hue itself tweens through the shared dot variants. */}
      <span
        key={presence}
        aria-hidden
        data-slot="agent-presence-dot"
        className={cn(
          statusDotVariants({ status: presence }),
          "s02-check-pop shrink-0 transition-[background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
        )}
      />
      {!dotOnly ? (
        <span
          key={resolvedLabel}
          data-slot="agent-presence-label"
          className="truncate transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
        >
          {resolvedLabel}
        </span>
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
