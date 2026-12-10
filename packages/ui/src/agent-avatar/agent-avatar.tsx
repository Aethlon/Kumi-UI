import { AgentMark, resolveAgentTone } from "../agent-ui"
import { Avatar, AvatarFallback, AvatarImage } from "../avatar/avatar"
import { statusDotVariants } from "../status-indicator/status-indicator"
import { cn } from "@kumi/utils"

import {
  agentAvatarFallbackVariants,
  agentAvatarVariants,
  type AgentAvatarVariantProps,
} from "./agent-avatar.variants"
import type { AgentAvatarProps, AgentAvatarStatus } from "./agent-avatar.types"

const STATUS_LABEL: Record<AgentAvatarStatus, string> = {
  online: "Online",
  busy: "Busy",
  running: "Running",
  idle: "Idle",
  offline: "Offline",
  paused: "Paused",
  error: "Error",
  complete: "Complete",
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

/**
 * Agent avatar with three faces — photo, deterministic pixel sigil, or
 * tonal initials — and an optional status dot. Reuses the Avatar
 * primitive for image/fallback plumbing and the status dot variants
 * for the overlay hue.
 */
function AgentAvatar({
  name,
  src,
  alt,
  tone = "auto",
  sigil = false,
  active = false,
  status = "idle",
  showStatus = true,
  size = "md",
  className,
  ...props
}: AgentAvatarProps & AgentAvatarVariantProps) {
  const resolvedSize = size ?? "md"
  const avatarSize = resolvedSize === "lg" || resolvedSize === "xl" ? "lg" : resolvedSize === "xs" || resolvedSize === "sm" ? "sm" : "default"
  const markSize = resolvedSize === "lg" || resolvedSize === "xl" ? "lg" : resolvedSize === "xs" || resolvedSize === "sm" ? "sm" : "md"
  const resolvedTone = resolveAgentTone(name, tone)
  const label = `${name}, ${STATUS_LABEL[status]}`

  return (
    <span
      data-slot="agent-avatar"
      data-size={resolvedSize}
      data-status={status}
      role="img"
      aria-label={label}
      title={label}
      className={cn(agentAvatarVariants({ size: resolvedSize }), className)}
      {...props}
    >
      <Avatar size={avatarSize} className="size-full">
        {src ? <AvatarImage src={src} alt={alt ?? name} /> : null}
        {!src && sigil ? (
          <AvatarFallback className="bg-transparent p-0 hover:bg-transparent">
            <AgentMark name={name} tone={tone} active={active} size={markSize} className="size-full" />
          </AvatarFallback>
        ) : (
          <AvatarFallback
            aria-label={name}
            className={cn(
              "size-full rounded-full",
              agentAvatarFallbackVariants({ tone: resolvedTone }),
              resolvedSize === "xs" && "text-[0.55rem]",
            )}
          >
            {initials(name)}
          </AvatarFallback>
        )}
      </Avatar>
      {showStatus ? (
        <span
          key={status}
          aria-hidden
          data-slot="agent-avatar-status"
          data-status={status}
          className="s02-check-pop absolute right-0 bottom-0 flex size-3 items-center justify-center rounded-full ring-2 ring-background"
        >
          <span
            className={cn(
              statusDotVariants({ status }),
              "size-2 transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)]",
            )}
          />
        </span>
      ) : null}
    </span>
  )
}

export { AgentAvatar }
