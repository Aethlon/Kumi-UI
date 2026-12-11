import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { StampIcon as Stamp } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback, AvatarGroup } from "../avatar/avatar"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"
import { approveBarVariants, type ApproveBarVariantProps } from "./approve-bar.variants"

export type ApproverStatus = "approved" | "pending" | "changes-requested"

export interface Approver {
  /** Reviewer display name; also the avatar's accessible label. */
  name: string
  /** Avatar fallback initials. Derived from the name when omitted. */
  initials?: string
  /** This reviewer's current state. */
  status: ApproverStatus
}

export interface ApproveBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card title. */
  title?: string
  /** Reviewers whose states roll up into the bar. */
  approvers: Approver[]
  /** Approvals required to pass. Defaults to the reviewer count. */
  requiredApprovals?: number
}

function initialsOf(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

const STATUS_LABEL: Record<ApproverStatus, string> = {
  approved: "approved",
  pending: "pending",
  "changes-requested": "requested changes",
}

function ApproveBar({
  title = "Approvals",
  approvers,
  requiredApprovals,
  variant,
  size,
  className,
  ...props
}: ApproveBarProps & ApproveBarVariantProps) {
  const approved = approvers.filter((approver) => approver.status === "approved").length
  const changesRequested = approvers.filter((approver) => approver.status === "changes-requested").length
  const required = Math.max(0, requiredApprovals ?? approvers.length)
  const met = required > 0 && approved >= required && changesRequested === 0
  const fill = changesRequested > 0 ? "bg-rx-rose" : met ? "bg-rx-emerald" : "bg-brand"

  return (
    <div data-slot="approve-bar" data-met={met ? "true" : "false"} className={cn(approveBarVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Stamp size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs whitespace-nowrap tabular-nums text-muted-foreground">
          {approved}/{required} APPROVALS
        </p>
      </div>

      <ProgressPrimitive.Root
        role="meter"
        value={approved}
        min={0}
        max={Math.max(required, approvers.length, 1)}
        aria-label={title}
        aria-valuetext={`${approved} of ${required} required approvals${changesRequested > 0 ? `, ${changesRequested} changes requested` : ""}`}
        className="w-full"
      >
        <ProgressTrack className="h-2">
          <ProgressIndicator
            className={cn(fill, "transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none [&>span]:hidden")}
          />
        </ProgressTrack>
      </ProgressPrimitive.Root>

      {approvers.length > 0 ? (
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2">
          <AvatarGroup aria-label={approvers.map((approver) => `${approver.name}: ${STATUS_LABEL[approver.status]}`).join(", ")}>
            {approvers.map((approver) => (
              <Avatar
                key={approver.name}
                size="sm"
                className={cn(
                  approver.status === "approved" && "ring-2 ring-rx-emerald/60",
                  approver.status === "changes-requested" && "ring-2 ring-rx-rose/60",
                )}
              >
                <AvatarFallback>{approver.initials ?? initialsOf(approver.name)}</AvatarFallback>
              </Avatar>
            ))}
          </AvatarGroup>
          <ul className="flex min-w-0 flex-wrap gap-x-3 gap-y-1 text-xs font-normal text-muted-foreground">
            {approvers.map((approver) => (
              <li key={`label-${approver.name}`} className="inline-flex items-center gap-1">
                <span className="text-foreground">{approver.name}</span>
                <span
                  className={cn(
                    approver.status === "approved" && "text-rx-emerald",
                    approver.status === "changes-requested" && "text-rx-rose",
                  )}
                >
                  {STATUS_LABEL[approver.status]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-xs font-normal text-muted-foreground">No reviewers assigned yet.</p>
      )}

      <p
        aria-live="polite"
        className={cn(
          "text-xs font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          changesRequested > 0 ? "text-rx-rose" : met ? "text-rx-emerald" : "text-muted-foreground",
        )}
      >
        {changesRequested > 0
          ? `${changesRequested} reviewer${changesRequested === 1 ? "" : "s"} requested changes`
          : met
            ? "Required approvals met"
            : `${Math.max(0, required - approved)} more approval${required - approved === 1 ? "" : "s"} needed`}
      </p>
    </div>
  )
}

export { ApproveBar }
