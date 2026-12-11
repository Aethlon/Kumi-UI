import * as React from "react"
import { CheckIcon as Check, EyeIcon as Eye } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { AgentMark, AgentStatusPill, AgentTelemetryStrip, type AgentPillStatus } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { WorkerStatus } from "../worker-status/worker-status"
import type { SupervisorApproval, SupervisorPanelProps } from "./supervisor-panel.types"
import {
  supervisorPanelVariants,
  type SupervisorPanelVariantProps,
} from "./supervisor-panel.variants"

/* Remounts on change so the short eased entrance replays: counts roll. */
function RollValue({ value }: { value: React.ReactNode }) {
  return (
    <span
      key={String(value)}
      data-motion="roll"
      className="inline-block tabular-nums [animation:s02-item-in_240ms_var(--ease-snappy)]"
    >
      {value}
    </span>
  )
}

function SupervisorPanel({
  title = "Supervisor",
  subtitle = "Oversight · fleet",
  workers = [],
  approvals = [],
  onApprove,
  onReject,
  onSelectWorker,
  onReviewApprovals,
  variant,
  className,
  children,
  ...props
}: SupervisorPanelProps & SupervisorPanelVariantProps) {
  const [dismissedIds, setDismissedIds] = React.useState<ReadonlySet<string>>(new Set())
  const [exitingIds, setExitingIds] = React.useState<ReadonlySet<string>>(new Set())
  const exitTimers = React.useRef<number[]>([])

  React.useEffect(() => {
    const timers = exitTimers.current
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  const uncontrolled = onApprove === undefined && onReject === undefined
  const visibleApprovals = uncontrolled
    ? approvals.filter((approval) => !dismissedIds.has(approval.id))
    : approvals

  const runningCount = workers.filter((worker) => worker.status === "running").length
  const failedCount = workers.filter((worker) => worker.status === "failed").length
  const pendingCount = visibleApprovals.length

  const pillStatus: AgentPillStatus =
    pendingCount > 0 ? "waiting" : runningCount > 0 ? "running" : failedCount > 0 ? "failed" : "idle"
  const pillLabel =
    pendingCount > 0
      ? `${pendingCount} to review`
      : runningCount > 0
        ? `${runningCount} running`
        : undefined

  function decide(approval: SupervisorApproval, approved: boolean) {
    if (approved) onApprove?.(approval)
    else onReject?.(approval)
    if (uncontrolled && !exitingIds.has(approval.id)) {
      // Presence state: collapse the row first, remove it after the exit tween.
      setExitingIds((current) => new Set(current).add(approval.id))
      const timer = window.setTimeout(() => {
        setDismissedIds((current) => new Set(current).add(approval.id))
        setExitingIds((current) => {
          const next = new Set(current)
          next.delete(approval.id)
          return next
        })
      }, 200)
      exitTimers.current.push(timer)
    }
  }

  return (
    <section
      data-slot="supervisor-panel"
      aria-label={title}
      className={cn(supervisorPanelVariants({ variant }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/25 pb-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden
            className="grid size-8 shrink-0 place-items-center rounded-lg border border-border/35 bg-muted/45 text-rx-sky"
          >
            <Eye size={16} weight="light" />
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-normal text-foreground">{title}</h3>
            <p className="truncate text-xs font-normal text-muted-foreground">{subtitle}</p>
          </div>
        </div>
        <span
          key={`${pillStatus}-${pillLabel ?? ""}`}
          data-motion="status"
          className="inline-flex [animation:s02-item-in_200ms_var(--ease-snappy)]"
        >
          <AgentStatusPill status={pillStatus} label={pillLabel} />
        </span>
      </div>

      <AgentTelemetryStrip
        cells={[
          { label: "Workers", value: <RollValue value={workers.length} /> },
          { label: "Running", value: <RollValue value={runningCount} /> },
          { label: "Needs you", value: <RollValue value={pendingCount} /> },
          { label: "Failed", value: <RollValue value={failedCount} /> },
        ]}
      />

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 px-0.5">
          <p className="text-micro">Pending approvals</p>
          <Badge variant="secondary" aria-label={`${pendingCount} pending approvals`}>
            <span className="font-dotmatrix">
              <RollValue value={pendingCount} />
            </span>
          </Badge>
        </div>
        {visibleApprovals.length > 0 ? (
          <ul className="flex flex-col gap-1.5">
            {visibleApprovals.map((approval) => {
              const exiting = exitingIds.has(approval.id)
              return (
                <li
                  key={approval.id}
                  data-exiting={exiting || undefined}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    exiting ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100",
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border/25 bg-muted/25 px-3 py-2.5 transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/40">
                      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="truncate text-sm font-normal text-foreground">
                          {approval.title}
                        </span>
                        {approval.detail || approval.requester ? (
                          <span className="truncate font-dotmatrix text-[0.68rem] text-muted-foreground">
                            {[approval.requester, approval.detail].filter(Boolean).join(" · ")}
                          </span>
                        ) : null}
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5">
                        <Button
                          type="button"
                          size="xs"
                          onClick={() => decide(approval, true)}
                          disabled={exiting}
                          aria-label={`Approve ${approval.title}`}
                          className="min-h-11 sm:min-h-6"
                        >
                          Approve
                        </Button>
                        <Button
                          type="button"
                          size="xs"
                          variant="ghost"
                          onClick={() => decide(approval, false)}
                          disabled={exiting}
                          aria-label={`Reject ${approval.title}`}
                          className="min-h-11 text-rx-rose hover:text-rx-rose sm:min-h-6"
                        >
                          Reject
                        </Button>
                      </span>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="s02-pop-in flex items-center gap-2 rounded-xl border border-border/25 bg-muted/25 px-3 py-2.5 text-sm font-normal text-muted-foreground">
            <Check size={16} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
            All caught up — no approvals waiting.
          </p>
        )}
      </div>

      {workers.length > 0 ? (
        <div className="flex flex-col gap-1">
          <p className="px-0.5 text-micro">Workers</p>
          <ul className="s02-list-in flex flex-col gap-0.5">
            {workers.map((worker) => {
              const row = (
                <>
                  <AgentMark
                    name={worker.name}
                    size="sm"
                    active={worker.status === "running"}
                  />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-sm font-normal text-foreground">
                      {worker.name}
                    </span>
                    {worker.task ? (
                      <span className="truncate font-dotmatrix text-[0.68rem] text-muted-foreground">
                        {worker.task}
                      </span>
                    ) : null}
                  </span>
                  <WorkerStatus status={worker.status ?? "idle"} appearance="plain" />
                </>
              )
              return (
                <li key={worker.id}>
                  {onSelectWorker ? (
                    <button
                      type="button"
                      onClick={() => onSelectWorker(worker)}
                      aria-label={worker.name}
                      className="flex min-h-11 w-full min-w-0 cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left outline-none transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] active:bg-muted/60 motion-reduce:transition-none"
                    >
                      {row}
                    </button>
                  ) : (
                    <div className="flex min-h-11 w-full min-w-0 items-center gap-2.5 rounded-lg px-2.5 py-1.5">
                      {row}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}

      {children}
      {onReviewApprovals && pendingCount > 0 ? (
        <div className="flex justify-end">
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={onReviewApprovals}
            className="min-h-11 sm:min-h-7"
          >
            Review all
          </Button>
        </div>
      ) : null}
    </section>
  )
}

export { SupervisorPanel }
