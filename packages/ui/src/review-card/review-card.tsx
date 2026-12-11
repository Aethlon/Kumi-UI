import type * as React from "react"
import {
  ChatCircleIcon as ChatCircle,
  CircleCheckIcon as CheckCircle,
  ClockIcon as Clock,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { reviewCardVariants, type ReviewCardVariantProps } from "./review-card.variants"

export type ReviewVerdict = "approved" | "changes-requested" | "commented" | "pending"

export interface ReviewCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Reviewer display name. */
  reviewerName: string
  /** Reviewer initials for the avatar fallback. Derived from the name when omitted. */
  reviewerInitials?: string
  /** Review verdict. Defaults to "pending". */
  verdict?: ReviewVerdict
  /** Number of comments left with the review. */
  commentsCount?: number
  /** Human time label, e.g. "3h ago". */
  timeLabel?: string
  /** Short review summary shown under the reviewer row. */
  summary?: string
}

const VERDICT_META: Record<ReviewVerdict, { label: string; textClass: string; icon: React.ReactNode }> = {
  approved: {
    label: "Approved",
    textClass: "text-rx-emerald",
    icon: <CheckCircle size={14} weight="light" aria-hidden />,
  },
  "changes-requested": {
    label: "Changes requested",
    textClass: "text-rx-rose",
    icon: <XCircle size={14} weight="light" aria-hidden />,
  },
  commented: {
    label: "Commented",
    textClass: "text-rx-sky",
    icon: <ChatCircle size={14} weight="light" aria-hidden />,
  },
  pending: {
    label: "Pending review",
    textClass: "text-rx-amber",
    icon: <Clock size={14} weight="light" aria-hidden />,
  },
}

function initialsOf(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

function ReviewCard({
  reviewerName,
  reviewerInitials,
  verdict = "pending",
  commentsCount,
  timeLabel,
  summary,
  variant,
  size,
  className,
  ...props
}: ReviewCardProps & ReviewCardVariantProps) {
  const meta = VERDICT_META[verdict]

  return (
    <div data-slot="review-card" data-verdict={verdict} className={cn(reviewCardVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <Avatar size="sm" aria-hidden>
            <AvatarFallback>{reviewerInitials ?? initialsOf(reviewerName)}</AvatarFallback>
          </Avatar>
          <p className="min-w-0 truncate text-sm font-normal text-foreground">{reviewerName}</p>
        </div>
        <Badge
          variant="outline"
          key={verdict}
          className={cn(
            "shrink-0 gap-1 transition-[background-color,color,border-color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            meta.textClass,
          )}
        >
          {meta.icon}
          <span className="font-normal">{meta.label}</span>
        </Badge>
      </div>

      {summary ? <p className="text-xs leading-relaxed font-normal text-muted-foreground">{summary}</p> : null}

      {(commentsCount !== undefined || timeLabel) && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border/35 pt-3 text-xs font-normal text-muted-foreground">
          {commentsCount !== undefined ? (
            <span className="inline-flex items-center gap-1">
              <ChatCircle size={14} weight="light" aria-hidden />
              <span>
                <span className="font-dotmatrix tabular-nums">{commentsCount}</span> {commentsCount === 1 ? "comment" : "comments"}
              </span>
            </span>
          ) : null}
          {timeLabel ? <span className="font-dotmatrix tabular-nums">{timeLabel}</span> : null}
        </div>
      )}
    </div>
  )
}

export { ReviewCard }
