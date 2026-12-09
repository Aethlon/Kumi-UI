import * as React from "react"
import { ArrowClockwise, Check, ShieldCheck, Warning } from "@phosphor-icons/react"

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
      aria-label={labels?.title ?? title}
      className={cn("max-w-md", className)}
    >
      <AgentSurfaceHeader
        icon={<ShieldCheck size={16} weight="light" className="text-foreground" aria-hidden />}
        title={labels?.title ?? title}
        subtitle={subtitle}
        right={
          <div className="flex items-center gap-1.5">
            <AgentStatusPill
              status={overallStatus}
              label={failCount > 0 ? `${failCount} Failed` : pendingCount > 0 ? "Verifying" : "All green"}
            />
            {onRerun ? (
              <Button size="icon-xs" variant="ghost" aria-label={labels?.rerun ?? "Re-run checks"} onClick={onRerun}>
                <ArrowClockwise size={13} weight="light" />
              </Button>
            ) : null}
          </div>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Passing", value: `${passCount}/${checks.length}` },
            { label: "Failed", value: failCount },
            { label: "Pending", value: pendingCount },
          ]}
        />
      ) : null}

      <ul className="grid gap-1.5">
        {checks.map((check) => {
          return (
            <li
              key={check.label}
              className={cn(
                "flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-xs",
                check.status === "fail"
                  ? "bg-muted/75 shadow-[inset_2px_0_0_var(--foreground)]"
                  : "bg-muted/35",
              )}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                {check.status === "pending" ? (
                  <Spinner className="size-3.5 shrink-0" />
                ) : check.status === "fail" ? (
                  <Warning size={14} weight="light" className="shrink-0 text-foreground" aria-hidden />
                ) : (
                  <Check size={14} weight="light" className="shrink-0 text-foreground" aria-hidden />
                )}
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
