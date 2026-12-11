import { CheckIcon as Check, UsersIcon as Users, OctagonXIcon as XCircle } from "@kumi/icons"

import { AgentSurface, AgentSurfaceHeader } from "../agent-ui"
import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import { approvalChainVariants } from "./approval-chain.variants"
import type { ApprovalChainProps, ApproverState } from "./approval-chain.types"

const STATE_BADGE: Record<ApproverState, { variant: "default" | "secondary" | "outline" | "destructive" | "ghost"; label: string }> = {
  approved: { variant: "default", label: "APPROVED" },
  waiting: { variant: "secondary", label: "WAITING" },
  pending: { variant: "outline", label: "PENDING" },
  denied: { variant: "destructive", label: "DENIED" },
  skipped: { variant: "ghost", label: "SKIPPED" },
}

/* The badge dot carries the state hue; the label always prints the state. */
const STATE_DOT: Record<ApproverState, string> = {
  approved: "bg-rx-emerald",
  waiting: "bg-rx-amber",
  pending: "bg-rx-sky",
  denied: "bg-rx-rose",
  skipped: "bg-muted-foreground/50",
}

function initials(name: string) {
  return name.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase() || "?"
}

function ApprovalChain({ approvers, title = "Approval chain", subtitle, onApprove, onDeny, density = "comfortable", className }: ApprovalChainProps) {
  const current = approvers.find((a) => a.state === "waiting")
  const approved = approvers.filter((a) => a.state === "approved").length
  const denied = approvers.some((a) => a.state === "denied")
  const percent = approvers.length === 0 ? 0 : Math.round((approved / approvers.length) * 100)

  return (
    <AgentSurface data-slot="approval-chain" aria-label={title} className={cn(approvalChainVariants({ density }), className)}>
      <AgentSurfaceHeader
        icon={<Users size={16} weight="light" aria-hidden className="text-foreground" />}
        title={title}
        subtitle={subtitle}
        right={<span key={`${approved}-${approvers.length}`} className="s02-pop-in font-dotmatrix text-xs text-muted-foreground tabular-nums">{approved}/{approvers.length}</span>}
      />
      <Progress value={percent} aria-label={`${percent}% of approvers have approved`} />
      {approvers.length === 0 ? (
        <p className="s02-pop-in rounded-lg bg-muted/40 px-3 py-6 text-center text-sm font-normal text-muted-foreground">
          No approvers in this chain yet.
        </p>
      ) : (
        <ol className="s02-list-in flex flex-col gap-1.5">
          {approvers.map((approver) => {
            const badge = STATE_BADGE[approver.state]
            const isCurrent = current?.id === approver.id
            return (
              <li
                key={approver.id}
                aria-current={isCurrent ? "step" : undefined}
                data-state={approver.state}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2 transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)]",
                  isCurrent ? "bg-muted/75 shadow-[var(--shadow-surface)]" : "hover:bg-muted/40",
                )}
              >
                <Avatar
                  size="sm"
                  className={cn(
                    "shrink-0 transition-shadow duration-200 ease-[var(--ease-snappy)]",
                    isCurrent && "ring-2 ring-brand/35",
                  )}
                >
                  <AvatarFallback>{initials(approver.name)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-normal text-foreground">{approver.name}</p>
                  <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                    {[approver.role, approver.time, approver.note].filter(Boolean).join(" · ")}
                  </p>
                </div>
                <Badge key={approver.state} variant={badge.variant} className="s02-pop-in shrink-0 gap-1 font-dotmatrix text-[0.6rem]">
                  <span aria-hidden className={cn("size-1.5 rounded-full", STATE_DOT[approver.state])} />
                  {badge.label}
                </Badge>
              </li>
            )
          })}
        </ol>
      )}
      {current && (onApprove || onDeny) ? (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          {onDeny ? (
            <Button variant="secondary" size="sm" aria-label={`Deny as ${current.name}`} onClick={() => onDeny(current.id)} className="min-h-11 flex-1 sm:min-h-8">
              Deny
            </Button>
          ) : null}
          {onApprove ? (
            <Button size="sm" aria-label={`Approve as ${current.name}`} onClick={() => onApprove(current.id)} className="min-h-11 flex-1 sm:min-h-8">
              Approve
            </Button>
          ) : null}
        </div>
      ) : null}
      <p aria-live="polite" className="flex items-center gap-2 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {denied ? (
          <><XCircle size={14} weight="light" aria-hidden className="text-rx-rose" />Chain blocked — a denial stops the request</>
        ) : current ? (
          <><span aria-hidden className="s02-breathe size-1.5 rounded-full bg-rx-amber" />Waiting on {current.name}</>
        ) : approvers.length > 0 ? (
          <><Check size={14} weight="light" aria-hidden className="text-rx-emerald" />Chain complete — all approvers signed off</>
        ) : (
          "No chain to complete"
        )}
      </p>
    </AgentSurface>
  )
}

export { ApprovalChain }
