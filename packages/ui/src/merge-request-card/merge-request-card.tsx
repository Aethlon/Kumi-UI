import * as React from "react"
import {
  ArrowRightIcon as ArrowRight,
  CircleCheckIcon as CheckCircle,
  GitBranchIcon as GitBranch,
  GitPullRequestIcon as GitPullRequest,
  StampIcon as Stamp,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { mergeRequestCardVariants, type MergeRequestCardVariantProps } from "./merge-request-card.variants"

export type MergeRequestStatus = "open" | "draft" | "merged" | "closed"

export interface MergeRequestCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Pull/merge request title. */
  title: string
  /** Request number, shown as `#<number>`. */
  number?: number
  /** Author display name. */
  authorName: string
  /** Author initials for the avatar fallback. Derived from the name when omitted. */
  authorInitials?: string
  /** Source branch. */
  sourceBranch: string
  /** Target branch. */
  targetBranch: string
  /** Request state. Defaults to "open". */
  status?: MergeRequestStatus
  /** Passed checks count, shown with `checksTotal`. */
  checksPassed?: number
  /** Total checks count, shown with `checksPassed`. */
  checksTotal?: number
  /** Approval count summary, e.g. "2 approvals". */
  approvalsLabel?: string
  /** Human "updated" label, e.g. "2h ago". */
  updatedLabel?: string
}

const STATUS_META: Record<MergeRequestStatus, { label: string; textClass: string }> = {
  open: { label: "Open", textClass: "text-rx-emerald" },
  draft: { label: "Draft", textClass: "text-rx-amber" },
  merged: { label: "Merged", textClass: "text-rx-violet" },
  closed: { label: "Closed", textClass: "text-rx-rose" },
}

function initialsOf(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

function MergeRequestCard({
  title,
  number,
  authorName,
  authorInitials,
  sourceBranch,
  targetBranch,
  status = "open",
  checksPassed,
  checksTotal,
  approvalsLabel,
  updatedLabel,
  variant,
  size,
  className,
  ...props
}: MergeRequestCardProps & MergeRequestCardVariantProps) {
  const meta = STATUS_META[status]
  const checksTone =
    checksPassed !== undefined && checksTotal !== undefined && checksTotal > 0
      ? checksPassed >= checksTotal
        ? "text-rx-emerald"
        : "text-rx-amber"
      : "text-muted-foreground"
  const checksPercent =
    checksPassed !== undefined && checksTotal !== undefined && checksTotal > 0
      ? Math.min(100, Math.max(0, Math.round((checksPassed / checksTotal) * 100)))
      : undefined
  /* Bars grow from zero once on mount (<=300ms), then tween with value
     changes; under reduced motion the transition collapses to the end. */
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMounted(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  return (
    <div data-slot="merge-request-card" data-status={status} className={cn(mergeRequestCardVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-start justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <GitPullRequest size={16} weight="light" aria-hidden className={cn("shrink-0", meta.textClass)} />
          <span className="min-w-0">
            <span className="break-words">{title}</span>
            {number !== undefined ? <span className="ml-1.5 font-dotmatrix text-xs text-muted-foreground">#{number}</span> : null}
          </span>
        </p>
        <Badge variant="outline" className={cn("shrink-0", meta.textClass)}>
          <span key={status} className="s02-pop-in inline-block font-normal motion-reduce:animate-none">
            {meta.label}
          </span>
        </Badge>
      </div>

      <div className="flex min-w-0 items-center gap-2">
        <Avatar size="sm" aria-hidden>
          <AvatarFallback>{authorInitials ?? initialsOf(authorName)}</AvatarFallback>
        </Avatar>
        <p className="min-w-0 truncate text-xs font-normal text-muted-foreground">
          <span className="text-foreground">{authorName}</span>
          {updatedLabel ? <span> · updated {updatedLabel}</span> : null}
        </p>
      </div>

      <div className="flex min-w-0 flex-wrap items-center gap-1.5 text-xs font-normal text-muted-foreground">
        <GitBranch size={14} weight="light" aria-hidden className="shrink-0" />
        <span className="max-w-full min-w-0 truncate rounded-md border border-border/35 bg-muted/50 px-1.5 py-0.5 font-dotmatrix">{sourceBranch}</span>
        <ArrowRight size={14} weight="light" aria-hidden className="shrink-0" />
        <span className="max-w-full min-w-0 truncate rounded-md border border-border/35 bg-muted/50 px-1.5 py-0.5 font-dotmatrix">{targetBranch}</span>
      </div>

      {(checksPassed !== undefined || approvalsLabel) && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border/35 pt-3 text-xs font-normal text-muted-foreground">
          {checksPassed !== undefined && checksTotal !== undefined ? (
            <span className={cn("inline-flex items-center gap-1", checksTone)}>
              <CheckCircle size={14} weight="light" aria-hidden />
              <span className="font-dotmatrix tabular-nums">
                {checksPassed}/{checksTotal} checks
              </span>
            </span>
          ) : null}
          {approvalsLabel ? (
            <span className="inline-flex items-center gap-1">
              <Stamp size={14} weight="light" aria-hidden />
              {approvalsLabel}
            </span>
          ) : null}
          {checksPercent !== undefined ? (
            <span
              aria-hidden
              data-checks-bar=""
              className="h-1 w-full overflow-hidden rounded-full bg-muted"
            >
              <span
                className={cn(
                  "block h-full rounded-full transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                  checksPercent >= 100 ? "bg-rx-emerald" : "bg-rx-amber",
                )}
                style={{ width: `${mounted ? checksPercent : 0}%` }}
              />
            </span>
          ) : null}
        </div>
      )}
    </div>
  )
}

export { MergeRequestCard }
