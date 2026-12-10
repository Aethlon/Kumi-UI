import { cn } from "@kumi/utils"

import { AgentMark, AgentStatusPill, AgentTelemetryStrip } from "../agent-ui"
import { Avatar, AvatarFallback, AvatarImage } from "../avatar/avatar"
import { agentProfileVariants, type AgentProfileVariantProps } from "./agent-profile.variants"
import type { AgentProfileProps } from "./agent-profile.types"

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

function AgentProfile({
  name,
  role,
  description,
  status,
  avatarSrc,
  tone = "auto",
  idLabel,
  meta,
  actions,
  className,
  variant,
  size,
  ...props
}: AgentProfileProps & AgentProfileVariantProps) {
  const markSize = size === "sm" ? "sm" : size === "lg" ? "lg" : "md"
  const avatarSize = size === "sm" ? "sm" : size === "lg" ? "lg" : "default"

  return (
    <section
      data-slot="agent-profile"
      aria-label={`${name} profile`}
      className={cn(agentProfileVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start gap-3">
        {avatarSrc ? (
          <Avatar size={avatarSize} className="mt-0.5">
            <AvatarImage src={avatarSrc} alt="" />
            <AvatarFallback>{initials(name) || "?"}</AvatarFallback>
          </Avatar>
        ) : (
          <div className="mt-0.5 shrink-0">
            <AgentMark name={name} tone={tone} size={markSize} active={status === "running"} />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <h3 className="truncate text-sm font-normal text-foreground">{name}</h3>
            {status ? <AgentStatusPill status={status} /> : null}
          </div>
          <p className="mt-0.5 flex flex-wrap items-baseline gap-x-2">
            {role ? <span className="truncate text-xs text-muted-foreground">{role}</span> : null}
            {idLabel ? (
              <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">{idLabel}</span>
            ) : null}
          </p>
          {description ? <p className="mt-1.5 text-sm font-normal text-muted-foreground">{description}</p> : null}
        </div>
        {actions ? <div className="flex shrink-0 items-center gap-1.5">{actions}</div> : null}
      </div>
      {meta && meta.length > 0 ? <AgentTelemetryStrip cells={meta} /> : null}
    </section>
  )
}

export { AgentProfile }
