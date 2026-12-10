import { Hand } from "@phosphor-icons/react"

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
      className={cn(approvalRequestCardVariants({ density }), className)}
    >
      <AgentSurfaceHeader
        icon={<Hand size={16} weight="light" aria-hidden className="text-foreground" />}
        title="Approval requested"
        subtitle={agent ? `From ${agent}` : undefined}
        right={
          expiresLabel ? (
            <Badge variant="outline" className="font-dotmatrix text-[0.6rem]">
              {expiresLabel.toUpperCase()}
            </Badge>
          ) : undefined
        }
      />
      <div className="flex items-center gap-2.5">
        <Avatar size="sm" className="shrink-0">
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
