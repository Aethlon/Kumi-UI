import { HandIcon as Hand } from "@kumi/icons"

import { AgentSurface, AgentSurfaceHeader } from "../agent-ui"
import { ApprovalCard } from "../approval-card/approval-card"
import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

import { approvalRequestCardVariants } from "./approval-request-card.variants"
import type { ApprovalRequestCardProps } from "./approval-request-card.types"

function initials(name: string) {
  return name.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase() || "?"
}

function ApprovalRequestCard({
  title,
  description,
  command,
  risk = "medium",
  requester,
  requesterRole,
  requestedAt,
  agent,
  expiresLabel,
  onApprove,
  onDeny,
  onUndo,
  density = "comfortable",
  className,
}: ApprovalRequestCardProps) {
  return (
    <AgentSurface
      data-slot="approval-request-card"
      aria-label={`Approval requested: ${title}`}
      className={cn(
        approvalRequestCardVariants({ density }),
        "transition-[border-color,background-color] duration-300 ease-[var(--ease-smooth)] has-[[data-state=approved]]:border-rx-emerald/40 has-[[data-state=denied]]:border-rx-rose/40",
        className,
      )}
    >
      <AgentSurfaceHeader
        icon={<Hand size={16} weight="light" aria-hidden className="text-foreground" />}
        title="Approval requested"
        subtitle={agent ? `From ${agent}` : undefined}
        right={
          expiresLabel ? (
            <Badge key={expiresLabel} variant="outline" className="s02-pop-in gap-1 font-dotmatrix text-[0.6rem]">
              <span aria-hidden className="s02-breathe size-1.5 rounded-full bg-rx-amber" />
              {expiresLabel.toUpperCase()}
            </Badge>
          ) : undefined
        }
      />
      <div className="flex min-w-0 items-center gap-2.5">
        <Avatar size="sm" className="shrink-0 ring-1 ring-border/40 transition-shadow duration-200 ease-[var(--ease-snappy)]">
          <AvatarFallback>{initials(requester)}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-normal text-foreground">{requester}</p>
          {requesterRole ? <p className="truncate text-xs font-normal text-muted-foreground">{requesterRole}</p> : null}
        </div>
        {requestedAt ? (
          <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">{requestedAt}</span>
        ) : null}
      </div>
      <ApprovalCard
        variant="plain"
        title={title}
        description={description}
        command={command}
        risk={risk}
        onApprove={onApprove}
        onDeny={onDeny}
        onUndo={onUndo}
      />
    </AgentSurface>
  )
}

export { ApprovalRequestCard }
