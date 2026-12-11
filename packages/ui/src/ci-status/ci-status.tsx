import type * as React from "react"
import {
  ArrowSquareOutIcon as ArrowSquareOut,
  CircleCheckIcon as CheckCircle,
  Loader2Icon as CircleNotch,
  ClockIcon as Clock,
  SettingsIcon as Gear,
  GitBranchIcon as GitBranch,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { ciStatusVariants, type CiStatusVariantProps } from "./ci-status.variants"

export type CiStatusValue = "success" | "failure" | "running" | "pending" | "queued" | "cancelled"

export interface CiStatusProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Pipeline name. */
  pipeline?: string
  /** Current pipeline state. */
  status: CiStatusValue
  /** Branch name shown with a branch icon. */
  branch?: string
  /** Short commit SHA shown in dotmatrix. */
  commit?: string
  /** Human-readable duration label, e.g. "4m 12s". */
  durationLabel?: string
  /** "View run" link target; the link is omitted without it. */
  href?: string
}

const STATUS_META: Record<
  CiStatusValue,
  { label: string; textClass: string; icon: React.ReactNode }
> = {
  success: {
    label: "Passed",
    textClass: "text-rx-emerald",
    icon: <CheckCircle size={14} weight="light" aria-hidden />,
  },
  failure: {
    label: "Failed",
    textClass: "text-rx-rose",
    icon: <XCircle size={14} weight="light" aria-hidden />,
  },
  running: {
    label: "Running",
    textClass: "text-rx-sky",
    icon: <CircleNotch size={14} weight="light" aria-hidden className="animate-spin motion-reduce:animate-none" />,
  },
  pending: {
    label: "Pending",
    textClass: "text-rx-amber",
    icon: <Clock size={14} weight="light" aria-hidden />,
  },
  queued: {
    label: "Queued",
    textClass: "text-muted-foreground",
    icon: <Clock size={14} weight="light" aria-hidden />,
  },
  cancelled: {
    label: "Cancelled",
    textClass: "text-muted-foreground",
    icon: <XCircle size={14} weight="light" aria-hidden />,
  },
}

function CiStatus({
  pipeline = "CI pipeline",
  status,
  branch,
  commit,
  durationLabel,
  href,
  variant,
  size,
  className,
  ...props
}: CiStatusProps & CiStatusVariantProps) {
  const meta = STATUS_META[status]
  const linkLabel = `View ${pipeline} run`

  return (
    <div data-slot="ci-status" data-status={status} className={cn(ciStatusVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-start justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Gear size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{pipeline}</span>
        </p>
        <Badge key={status} variant="outline" className={cn("s02-overlay-in shrink-0 gap-1 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", meta.textClass)}>
          {meta.icon}
          <span className="font-normal">{meta.label}</span>
        </Badge>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-normal text-muted-foreground">
        {branch ? (
          <span className="inline-flex min-w-0 items-center gap-1">
            <GitBranch size={14} weight="light" aria-hidden className="shrink-0" />
            <span className="truncate font-dotmatrix">{branch}</span>
          </span>
        ) : null}
        {commit ? <span className="font-dotmatrix tabular-nums">{commit}</span> : null}
        {durationLabel ? <span className="font-dotmatrix tabular-nums">{durationLabel}</span> : null}
      </div>

      {href ? (
        <a
          href={href}
          aria-label={linkLabel}
          className="inline-flex min-h-11 w-fit items-center gap-1 text-xs font-normal text-brand underline-offset-4 transition-colors duration-150 ease-[var(--ease-snappy)] hover:underline focus-visible:text-brand focus-visible:underline focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none"
        >
          View run
          <ArrowSquareOut size={14} weight="light" aria-hidden />
        </a>
      ) : null}
    </div>
  )
}

export { CiStatus }
