import { AgentMark, AgentStatusPill, type AgentPillStatus } from "../agent-ui"
import { cn } from "@kumi/utils"

import { agentIdentityVariants, type AgentIdentityVariantProps } from "./agent-identity.variants"
import type { AgentIdentityProps, AgentIdentityStatus } from "./agent-identity.types"

const PILL_LABEL: Record<AgentIdentityStatus, string> = {
  online: "Online",
  busy: "Busy",
  running: "Running",
  idle: "Idle",
  offline: "Offline",
  paused: "Paused",
  error: "Failed",
  complete: "Done",
}

function toPillStatus(status: AgentIdentityStatus): AgentPillStatus {
  if (status === "running" || status === "busy" || status === "online") return "running"
  if (status === "complete") return "done"
  if (status === "error") return "failed"
  if (status === "paused") return "paused"
  return "idle"
}

/**
 * One agent's identity row: sigil, name, role/model telemetry and a
 * trailing status pill plus optional actions. Matte, hairline-boxed
 * only in the "default" variant; use "plain" inside cards and rows.
 */
function AgentIdentity({
  name,
  role,
  model,
  code,
  status = "idle",
  tone = "auto",
  active = false,
  showStatus = true,
  actions,
  variant,
  size = "md",
  className,
  children,
  ...props
}: AgentIdentityProps & AgentIdentityVariantProps) {
  const markSize = size === "sm" ? "sm" : size === "lg" ? "lg" : "md"

  return (
    <div
      data-slot="agent-identity"
      data-status={status}
      data-size={size ?? "md"}
      className={cn(agentIdentityVariants({ variant, size }), className)}
      {...props}
    >
      <AgentMark name={name} tone={tone} active={active || status === "running"} size={markSize} />
      <div className="flex min-w-0 flex-1 flex-col justify-center">
        <div className="flex min-w-0 items-baseline gap-2">
          <span className="truncate font-normal text-foreground">{name}</span>
          {code ? (
            <span className="hidden shrink-0 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground min-[420px]:inline">
              {code}
            </span>
          ) : null}
        </div>
        {role || model ? (
          <div className="flex min-w-0 items-baseline gap-1.5">
            {role ? <span className="truncate text-xs text-muted-foreground">{role}</span> : null}
            {model ? (
              <span className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground">
                {model}
              </span>
            ) : null}
          </div>
        ) : null}
        {children}
      </div>
      {showStatus ? (
        <span
          key={status}
          data-slot="agent-identity-status"
          className="s02-pop-in shrink-0 motion-reduce:animate-none"
        >
          <AgentStatusPill status={toPillStatus(status)} label={PILL_LABEL[status]} />
        </span>
      ) : null}
      {actions ? <div className="flex shrink-0 items-center gap-1">{actions}</div> : null}
    </div>
  )
}

export { AgentIdentity }
