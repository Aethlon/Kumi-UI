import type * as React from "react"
import {
  ArrowSquareOutIcon as ArrowSquareOut,
  CircleCheckIcon as CheckCircle,
  Loader2Icon as CircleNotch,
  ClockIcon as Clock,
  ListChecksIcon as ListChecks,
  MinusCircleIcon as MinusCircle,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { checksListVariants, type ChecksListVariantProps } from "./checks-list.variants"

export type CheckItemStatus = "success" | "failure" | "running" | "pending" | "skipped" | "cancelled"

export interface CheckItem {
  /** Stable identifier for the check row. */
  id: string
  /** Check name, e.g. "Build", "Unit tests". */
  label: string
  /** Outcome or current state. */
  status: CheckItemStatus
  /** Human-readable duration label, e.g. "2m 03s". */
  durationLabel?: string
  /** Optional link to the check log; the label becomes the link. */
  href?: string
}

export interface ChecksListProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card title. */
  title?: string
  /** Check rows. */
  checks?: CheckItem[]
}

const STATUS_META: Record<CheckItemStatus, { label: string; textClass: string; icon: React.ReactNode }> = {
  success: {
    label: "Passed",
    textClass: "text-rx-emerald",
    icon: <CheckCircle size={16} weight="light" aria-hidden />,
  },
  failure: {
    label: "Failed",
    textClass: "text-rx-rose",
    icon: <XCircle size={16} weight="light" aria-hidden />,
  },
  running: {
    label: "Running",
    textClass: "text-rx-sky",
    icon: <CircleNotch size={16} weight="light" aria-hidden className="animate-spin motion-reduce:animate-none" />,
  },
  pending: {
    label: "Pending",
    textClass: "text-rx-amber",
    icon: <Clock size={16} weight="light" aria-hidden />,
  },
  skipped: {
    label: "Skipped",
    textClass: "text-muted-foreground",
    icon: <MinusCircle size={16} weight="light" aria-hidden />,
  },
  cancelled: {
    label: "Cancelled",
    textClass: "text-muted-foreground",
    icon: <XCircle size={16} weight="light" aria-hidden />,
  },
}

function ChecksList({
  title = "Checks",
  checks = [],
  variant,
  size,
  className,
  ...props
}: ChecksListProps & ChecksListVariantProps) {
  const passed = checks.filter((check) => check.status === "success").length
  const failed = checks.filter((check) => check.status === "failure").length
  const running = checks.filter((check) => check.status === "running" || check.status === "pending").length

  return (
    <div data-slot="checks-list" className={cn(checksListVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-start justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <ListChecks size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs whitespace-nowrap tabular-nums text-muted-foreground">
          {passed}/{checks.length} PASSED
        </p>
      </div>

      {checks.length > 0 ? (
        <ul className="s02-list-in flex flex-col divide-y divide-border/35">
          {checks.map((check) => {
            const meta = STATUS_META[check.status]
            return (
              <li key={check.id} data-status={check.status} className="flex min-h-11 min-w-0 items-center gap-2 py-2 first:pt-0 last:pb-0">
                <span key={check.status} className={cn("s02-overlay-in shrink-0 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", meta.textClass)}>{meta.icon}</span>
                {check.href ? (
                  <a
                    href={check.href}
                    aria-label={`${check.label}: ${meta.label}. View check log.`}
                    className="inline-flex min-w-0 items-center gap-1 truncate text-sm font-normal text-foreground underline-offset-4 transition-colors duration-150 ease-[var(--ease-snappy)] hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                  >
                    <span className="truncate">{check.label}</span>
                    <ArrowSquareOut size={14} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
                  </a>
                ) : (
                  <span className="min-w-0 truncate text-sm font-normal text-foreground">
                    {check.label}
                    <span className="sr-only">: {meta.label}</span>
                  </span>
                )}
                <span className="ml-auto flex shrink-0 items-center gap-2">
                  {check.durationLabel ? (
                    <span className="font-dotmatrix text-xs tabular-nums text-muted-foreground">{check.durationLabel}</span>
                  ) : null}
                  <span className={cn("hidden text-xs font-normal sm:inline", meta.textClass)} aria-hidden>
                    {meta.label}
                  </span>
                </span>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="text-xs font-normal text-muted-foreground">No checks reported yet.</p>
      )}

      {checks.length > 0 ? (
        <p aria-live="polite" className="font-dotmatrix text-xs tabular-nums text-muted-foreground">
          {failed > 0 ? <span className="text-rx-rose">{failed} FAILING · </span> : null}
          {running > 0 ? <span className="text-rx-amber">{running} RUNNING · </span> : null}
          {passed} PASSED · {checks.length} TOTAL
        </p>
      ) : null}
    </div>
  )
}

export { ChecksList }
