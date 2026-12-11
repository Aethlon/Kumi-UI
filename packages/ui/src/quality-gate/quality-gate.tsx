import * as React from "react"
import {
  ArrowClockwiseIcon as ArrowClockwise,
  CheckIcon as Check,
  ShieldCheckIcon as ShieldCheck,
  TriangleAlertIcon as Warning,
} from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { Spinner } from "../spinner/spinner"
import { cn } from "@kumi/utils"

type GateStatus = "pass" | "fail" | "pending"

interface QualityCheck {
  label: string
  status: GateStatus
  detail?: string
}

interface QualityGateLabels {
  title?: string
  rerun?: string
}

/* Keyed value: remounting on a new reading replays a short eased rise. */
function LiveValue({ value }: { value: React.ReactNode }) {
  return (
    <span
      key={String(value)}
      className="inline-block [animation:s02-item-in_240ms_var(--ease-snappy)_both]"
    >
      {value}
    </span>
  )
}

function QualityGate({
  checks,
  title = "Quality gate",
  subtitle,
  showTelemetry = true,
  labels,
  onRerun,
  className,
}: {
  checks: QualityCheck[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  labels?: QualityGateLabels
  onRerun?: () => void
  className?: string
}) {
  const passCount = checks.filter((c) => c.status === "pass").length
  const failCount = checks.filter((c) => c.status === "fail").length
  const pendingCount = checks.filter((c) => c.status === "pending").length

  const overallStatus =
    failCount > 0 ? "failed" : pendingCount > 0 ? "running" : "done"

  return (
    <AgentSurface
      data-slot="quality-gate"
      data-verdict={overallStatus}
      aria-label={labels?.title ?? title}
      className={cn("max-w-md", className)}
    >
      <AgentSurfaceHeader
        icon={<ShieldCheck size={16} weight="light" className="text-foreground" aria-hidden />}
        title={labels?.title ?? title}
        subtitle={subtitle}
        right={
          <div className="flex items-center gap-1.5">
            <span aria-live="polite" className="inline-flex">
              <LiveValue
                value={
                  <AgentStatusPill
                    status={overallStatus}
                    label={failCount > 0 ? `${failCount} Failed` : pendingCount > 0 ? "Verifying" : "All green"}
                  />
                }
              />
            </span>
            {onRerun ? (
              <Button
                size="icon-xs"
                variant="ghost"
                aria-label={labels?.rerun ?? "Re-run checks"}
                onClick={onRerun}
                className="max-sm:size-11"
              >
                <ArrowClockwise
                  size={13}
                  weight="light"
                  className="transition-transform duration-300 ease-[var(--ease-snappy)] group-hover/button:rotate-45"
                />
              </Button>
            ) : null}
          </div>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Passing", value: <LiveValue value={`${passCount}/${checks.length}`} /> },
            { label: "Failed", value: <LiveValue value={failCount} /> },
            { label: "Pending", value: <LiveValue value={pendingCount} /> },
          ]}
        />
      ) : null}

      <ul className="s02-list-in grid gap-1.5">
        {checks.map((check) => {
          return (
            <li
              key={check.label}
              data-status={check.status}
              className={cn(
                "flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 py-2 text-xs transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)]",
                check.status === "fail"
                  ? "bg-muted/75 shadow-[inset_2px_0_0_var(--rx-rose)]"
                  : "bg-muted/35 hover:bg-muted/50",
              )}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  key={check.status}
                  className="shrink-0 [animation:s02-item-in_200ms_var(--ease-snappy)_both]"
                >
                  {check.status === "pending" ? (
                    <Spinner className="size-3.5 shrink-0 text-rx-amber" />
                  ) : check.status === "fail" ? (
                    <Warning size={14} weight="light" className="shrink-0 text-rx-rose" aria-hidden />
                  ) : (
                    <Check size={14} weight="light" className="shrink-0 text-rx-emerald" aria-hidden />
                  )}
                </span>
                <span className="truncate text-sm text-foreground">{check.label}</span>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {check.detail ? (
                  <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    {check.detail}
                  </span>
                ) : null}
                <AgentStatusPill
                  status={check.status === "pass" ? "done" : check.status === "fail" ? "failed" : "running"}
                  label={check.status}
                />
              </div>
            </li>
          )
        })}
      </ul>
    </AgentSurface>
  )
}

export { QualityGate }
export type { GateStatus, QualityCheck, QualityGateLabels }
