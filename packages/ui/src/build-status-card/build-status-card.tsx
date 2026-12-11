import * as React from "react"
import {
  CircleCheckIcon as CheckCircle,
  Loader2Icon as CircleNotch,
  ClockIcon as Clock,
  HammerIcon as Hammer,
  MinusIcon as Minus,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { buildStatusCardVariants, type BuildStatusCardVariantProps } from "./build-status-card.variants"
import type { BuildStatus, BuildStatusCardProps, BuildStepStatus } from "./build-status-card.types"

const STATUS_WORD: Record<BuildStatus, string> = {
  queued: "Queued",
  running: "Running",
  passed: "Passed",
  failed: "Failed",
  canceled: "Canceled",
}

const STATUS_BADGE_CLASS: Record<BuildStatus, string> = {
  queued: "",
  running: "bg-rx-sky/10 text-rx-sky",
  passed: "bg-rx-emerald/10 text-rx-emerald",
  failed: "bg-rx-rose/10 text-rx-rose",
  canceled: "",
}

const STATUS_BAR_CLASS: Record<BuildStatus, string> = {
  queued: "bg-muted-foreground/40",
  running: "bg-rx-sky",
  passed: "bg-rx-emerald",
  failed: "bg-rx-rose",
  canceled: "bg-muted-foreground/40",
}

const STEP_ICON: Record<BuildStepStatus, typeof CheckCircle> = {
  passed: CheckCircle,
  failed: XCircle,
  running: CircleNotch,
  pending: Clock,
  skipped: Minus,
}

const STEP_CLASS: Record<BuildStepStatus, string> = {
  passed: "text-rx-emerald",
  failed: "text-rx-rose",
  running: "text-rx-sky",
  pending: "text-muted-foreground",
  skipped: "text-muted-foreground",
}

const STEP_WORD: Record<BuildStepStatus, string> = {
  passed: "Passed",
  failed: "Failed",
  running: "Running",
  pending: "Pending",
  skipped: "Skipped",
}

/* Staggered entrance for the step list: 40ms per row, capped at 280ms so the
   whole cascade settles well inside the 300ms budget. Reduced motion resets
   the delay globally in choreography.css. */
function staggerDelay(index: number) {
  return `${Math.min(index * 40, 280)}ms`
}

function BuildStatusCard({
  className,
  variant = "default",
  size = "md",
  title = "Build",
  branch,
  commit,
  status,
  duration,
  steps = [],
  onRetry,
  disabled = false,
  children,
  ...props
}: BuildStatusCardProps & BuildStatusCardVariantProps) {
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])

  const completed = steps.filter(
    (step) => step.status === "passed" || step.status === "failed" || step.status === "skipped",
  ).length
  const percent = steps.length > 0 ? Math.round((completed / steps.length) * 100) : 0
  const showRetry = (status === "failed" || status === "canceled") && onRetry !== undefined

  return (
    <div
      data-slot="build-status-card"
      data-status={status}
      data-mounted={mounted ? "true" : "false"}
      className={cn(buildStatusCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)]"
          >
            <Hammer size={16} weight="light" aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="truncate text-sm text-foreground">{title}</span>
            {branch || commit ? (
              <span className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-muted-foreground">
                {branch ? <span className="truncate">{branch}</span> : null}
                {branch && commit ? <span aria-hidden>·</span> : null}
                {commit ? (
                  <span className="font-dotmatrix text-xs tabular-nums">{commit}</span>
                ) : null}
              </span>
            ) : null}
          </span>
        </div>
        <Badge
          variant="outline"
          data-build-status={status}
          className={cn(
            "shrink-0 font-dotmatrix text-[0.65rem] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            STATUS_BADGE_CLASS[status],
          )}
        >
          {STATUS_WORD[status]}
        </Badge>
      </div>

      {duration || steps.length > 0 ? (
        <p aria-live="polite" className="flex flex-wrap items-center gap-x-2 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {duration ? <span>{duration}</span> : null}
          {duration && steps.length > 0 ? <span aria-hidden>·</span> : null}
          {steps.length > 0 ? (
            <span key={completed} className="s02-reveal inline-block">{`${completed}/${steps.length} STEPS`}</span>
          ) : null}
        </p>
      ) : null}

      {steps.length > 0 ? (
        <div
          role="progressbar"
          aria-label={`${title} progress`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          data-progress={percent}
          className="h-1 w-full overflow-hidden rounded-full bg-muted"
        >
          <span
            aria-hidden
            data-slot="build-progress-fill"
            data-ready={mounted ? "true" : "false"}
            className={cn(
              "block h-full rounded-full transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              STATUS_BAR_CLASS[status],
            )}
            style={{ width: `${mounted ? percent : 0}%` }}
          />
        </div>
      ) : null}

      {steps.length > 0 ? (
        <ul className="flex flex-col">
          {steps.map((step, index) => {
            const Icon = STEP_ICON[step.status]
            return (
              <li
                key={step.id}
                data-build-step={step.id}
                data-status={step.status}
                style={{ animationDelay: staggerDelay(index) }}
                className="s02-reveal flex items-center justify-between gap-3 border-b border-border/35 py-2 last:border-b-0"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Icon
                    size={16}
                    weight="light"
                    aria-hidden="true"
                    className={cn(
                      "transition-colors duration-200 ease-[var(--ease-snappy)]",
                      STEP_CLASS[step.status],
                      step.status === "running" && "animate-spin motion-reduce:animate-none",
                    )}
                  />
                  <span className="truncate text-sm text-foreground">{step.label}</span>
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  {step.duration ? (
                    <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">{step.duration}</span>
                  ) : null}
                  <span
                    className={cn(
                      "text-xs transition-colors duration-200 ease-[var(--ease-snappy)]",
                      STEP_CLASS[step.status],
                    )}
                  >
                    {STEP_WORD[step.status]}
                  </span>
                </span>
              </li>
            )
          })}
        </ul>
      ) : null}

      {showRetry ? (
        <div data-slot="build-retry" className="s02-reveal flex">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={disabled}
            onClick={onRetry}
            className="min-h-11 shrink-0 sm:min-h-7"
          >
            Retry build
          </Button>
        </div>
      ) : null}

      {children}
    </div>
  )
}

export { BuildStatusCard }
