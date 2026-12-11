import * as React from "react"
import {
  ChatCircleIcon as ChatCircle,
  CircleCheckIcon as CheckCircle,
  ScalesIcon as Scales,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { codeReviewBarVariants, type CodeReviewBarVariantProps } from "./code-review-bar.variants"

export type CodeReviewAction = "approve" | "request-changes" | "comment"

export interface CodeReviewBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  /** Bar title. */
  title?: string
  /** Disables all three actions. */
  disabled?: boolean
  /** Called when Approve is pressed, after local verdict state updates. */
  onApprove?: () => void
  /** Called when Request changes is pressed, after local verdict state updates. */
  onRequestChanges?: () => void
  /** Called when Comment is pressed; does not set a verdict. */
  onComment?: () => void
}

const VERDICT_TEXT: Record<Exclude<CodeReviewAction, "comment">, { label: string; textClass: string; icon: React.ReactNode }> = {
  approve: {
    label: "Approved",
    textClass: "text-rx-emerald",
    icon: <CheckCircle size={14} weight="light" aria-hidden />,
  },
  "request-changes": {
    label: "Changes requested",
    textClass: "text-rx-rose",
    icon: <XCircle size={14} weight="light" aria-hidden />,
  },
}

function CodeReviewBar({
  title = "Review changes",
  disabled,
  onApprove,
  onRequestChanges,
  onComment,
  variant,
  size,
  className,
  ...props
}: CodeReviewBarProps & CodeReviewBarVariantProps) {
  const [verdict, setVerdict] = React.useState<Exclude<CodeReviewAction, "comment"> | null>(null)

  const approve = () => {
    setVerdict("approve")
    onApprove?.()
  }
  const requestChanges = () => {
    setVerdict("request-changes")
    onRequestChanges?.()
  }

  return (
    <div data-slot="code-review-bar" data-verdict={verdict ?? "none"} className={cn(codeReviewBarVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Scales size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        {verdict ? (
          <Badge key={verdict} variant="outline" className={cn("s02-pop-in shrink-0 gap-1 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", VERDICT_TEXT[verdict].textClass)}>
            {VERDICT_TEXT[verdict].icon}
            <span className="font-normal">{VERDICT_TEXT[verdict].label}</span>
          </Badge>
        ) : (
          <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">NO VERDICT YET</span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" className="min-h-11 px-3" disabled={disabled} aria-pressed={verdict === "approve"} onClick={approve}>
          <CheckCircle data-icon="inline-start" size={14} weight="light" aria-hidden />
          Approve
        </Button>
        <Button
          type="button"
          size="sm"
          variant="destructive"
          disabled={disabled}
          className="min-h-11 px-3"
          aria-pressed={verdict === "request-changes"}
          onClick={requestChanges}
        >
          <XCircle data-icon="inline-start" size={14} weight="light" aria-hidden />
          Request changes
        </Button>
        <Button type="button" size="sm" variant="ghost" className="min-h-11 px-3" disabled={disabled} onClick={() => onComment?.()}>
          <ChatCircle data-icon="inline-start" size={14} weight="light" aria-hidden />
          Comment
        </Button>
      </div>

      <p key={verdict ?? "none"} className="s02-overlay-in text-xs font-normal text-muted-foreground transition-opacity duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none" role="status">
        {disabled
          ? "Review actions are unavailable right now."
          : verdict === "approve"
            ? "You approved these changes. The author can merge once checks pass."
            : verdict === "request-changes"
              ? "You requested changes. The author needs to address review comments."
              : "Choose a verdict, or leave a comment without blocking the merge."}
      </p>
    </div>
  )
}

export { CodeReviewBar }
