import * as React from "react"
import { Check, Eye } from "@phosphor-icons/react"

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
    if (uncontrolled) {
      setDismissedIds((current) => new Set(current).add(approval.id))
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
        <AgentStatusPill status={pillStatus} label={pillLabel} />
      </div>

      <AgentTelemetryStrip
        cells={[
          { label: "Workers", value: workers.length },
          { label: "Running", value: runningCount },
          { label: "Needs you", value: pendingCount },
          { label: "Failed", value: failedCount },
        ]}
      />

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 px-0.5">
          <p className="text-micro">Pending approvals</p>
          <Badge variant="secondary" aria-label={`${pendingCount} pending approvals`}>
            <span className="font-dotmatrix tabular-nums">{pendingCount}</span>
          </Badge>
        </div>
        {visibleApprovals.length > 0 ? (
          <ul className="flex flex-col gap-1.5">
            {visibleApprovals.map((approval) => (
              <li
                key={approval.id}
                className="flex flex-wrap items-center gap-2 rounded-xl border border-border/25 bg-muted/25 px-3 py-2.5"
              >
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
                    aria-label={`Approve ${approval.title}`}
                    className="min-h-9 sm:min-h-6"
                  >
                    Approve
                  </Button>
                  <Button
                    type="button"
                    size="xs"
                    variant="ghost"
                    onClick={() => decide(approval, false)}
                    aria-label={`Reject ${approval.title}`}
                    className="min-h-9 text-rx-rose hover:text-rx-rose sm:min-h-6"
                  >
                    Reject
                  </Button>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="flex items-center gap-2 rounded-xl border border-border/25 bg-muted/25 px-3 py-2.5 text-sm font-normal text-muted-foreground">
            <Check size={16} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
            All caught up — no approvals waiting.
          </p>
        )}
      </div>

      {workers.length > 0 ? (
        <div className="flex flex-col gap-1">
          <p className="px-0.5 text-micro">Workers</p>
          <ul className="flex flex-col gap-0.5">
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
                      className="flex min-h-11 w-full min-w-0 cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left outline-none transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50"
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
            className="min-h-9 sm:min-h-7"
          >
            Review all
          </Button>
        </div>
      ) : null}
    </section>
  )
}

export { SupervisorPanel }
