import * as React from "react"
import {
  CircleCheckIcon as CheckCircle,
  Loader2Icon as CircleNotch,
  TriangleAlertIcon as Warning,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import {
  diagnosticsPanelProVariants,
  type DiagnosticsPanelProVariantProps,
} from "./diagnostics-panel-pro.variants"
import type {
  DiagnosticsPanelProProps,
  DiagnosticsProCheck,
  DiagnosticsProStatus,
} from "./diagnostics-panel-pro.types"

const STATUS_ICON: Record<DiagnosticsProStatus, typeof CheckCircle> = {
  pass: CheckCircle,
  fail: XCircle,
  warn: Warning,
  pending: CircleNotch,
}

const STATUS_CLASS: Record<DiagnosticsProStatus, string> = {
  pass: "text-rx-emerald",
  fail: "text-rx-rose",
  warn: "text-rx-amber",
  pending: "text-muted-foreground",
}

const STATUS_WORD: Record<DiagnosticsProStatus, string> = {
  pass: "Pass",
  fail: "Fail",
  warn: "Warn",
  pending: "Pending",
}

interface CheckGroup {
  name: string | undefined
  checks: DiagnosticsProCheck[]
}

function groupChecks(checks: DiagnosticsProCheck[]): CheckGroup[] {
  const groups: CheckGroup[] = []
  const byName = new Map<string | undefined, CheckGroup>()
  for (const check of checks) {
    const key = check.group
    let group = byName.get(key)
    if (!group) {
      group = { name: key, checks: [] }
      byName.set(key, group)
      groups.push(group)
    }
    group.checks.push(check)
  }
  return groups
}

function DiagnosticsPanelPro({
  className,
  variant = "default",
  size = "md",
  title = "Diagnostics",
  checks = [],
  runDurationMs = 650,
  onRunComplete,
  lastRunAt,
  disabled = false,
  children,
  ...props
}: DiagnosticsPanelProProps & DiagnosticsPanelProVariantProps) {
  const [running, setRunning] = React.useState(false)
  const [hasRun, setHasRun] = React.useState(false)
  const [runId, setRunId] = React.useState(0)
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const checksRef = React.useRef(checks)
  checksRef.current = checks
  const onRunCompleteRef = React.useRef(onRunComplete)
  onRunCompleteRef.current = onRunComplete
  const lastRunAtRef = React.useRef(lastRunAt)
  lastRunAtRef.current = lastRunAt

  React.useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    },
    [],
  )

  const run = React.useCallback(() => {
    if (disabled || running || checksRef.current.length === 0) return
    setRunning(true)
    timerRef.current = setTimeout(() => {
      timerRef.current = null
      setRunning(false)
      setHasRun(true)
      setRunId((id) => id + 1)
      onRunCompleteRef.current?.(checksRef.current)
    }, Math.max(0, runDurationMs))
  }, [disabled, runDurationMs, running])

  const counts = React.useMemo(() => {
    const next: Record<DiagnosticsProStatus, number> = { pass: 0, fail: 0, warn: 0, pending: 0 }
    for (const check of checks) next[check.status] += 1
    return next
  }, [checks])

  const summary = running
    ? "RUNNING"
    : `${counts.pass} PASS · ${counts.warn} WARN · ${counts.fail} FAIL`
  const showLastRun = hasRun || lastRunAt !== undefined
  const groups = groupChecks(checks)

  return (
    <div
      data-slot="diagnostics-panel-pro"
      data-running={running || undefined}
      className={cn(diagnosticsPanelProVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="truncate text-sm text-foreground">{title}</span>
          <span aria-live="polite" className="flex flex-wrap items-center gap-x-1.5 font-dotmatrix text-xs text-muted-foreground tabular-nums">
            <span
              key={summary}
              className="inline-block motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]"
            >
              {summary}
            </span>
            {showLastRun ? (
              <span className="flex items-center gap-1.5">
                <span aria-hidden>·</span>
                <span>{lastRunAt ? `LAST RUN ${lastRunAt}` : "RUN COMPLETE"}</span>
              </span>
            ) : null}
          </span>
        </div>
        <span className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
          {counts.fail > 0 ? (
            <Badge
              key={`fail-${counts.fail}`}
              variant="outline"
              className="bg-rx-rose/10 font-dotmatrix text-[0.65rem] text-rx-rose motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]"
            >
              {`${counts.fail} FAIL`}
            </Badge>
          ) : null}
          {counts.warn > 0 ? (
            <Badge
              key={`warn-${counts.warn}`}
              variant="outline"
              className="bg-rx-amber/10 font-dotmatrix text-[0.65rem] text-rx-amber motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]"
            >
              {`${counts.warn} WARN`}
            </Badge>
          ) : null}
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={disabled || running || checks.length === 0}
            onClick={run}
            className="min-h-11 shrink-0 gap-1.5 active:scale-[0.98] sm:min-h-7"
          >
            <CircleNotch
              size={14}
              weight="light"
              aria-hidden="true"
              data-icon="inline-start"
              className={cn(running && "animate-spin motion-reduce:animate-none")}
            />
            {running ? "Running" : "Run checks"}
          </Button>
        </span>
      </div>

      {checks.length === 0 ? (
        <p className="rounded-lg border border-border/35 bg-muted/40 px-3 py-4 text-sm text-muted-foreground">
          No checks configured.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {groups.map((group, groupIndex) => (
            <div key={group.name ?? `ungrouped-${groupIndex}`} className="flex flex-col">
              {group.name ? (
                <p data-diagnostics-group={group.name} className="pb-1 font-dotmatrix text-xs tracking-wide text-muted-foreground uppercase">
                  {group.name}
                </p>
              ) : null}
              <ul key={runId} className="s02-list-in flex flex-col">
                {group.checks.map((check) => {
                  const status: DiagnosticsProStatus = running ? "pending" : check.status
                  const Icon = STATUS_ICON[status]
                  return (
                    <li
                      key={check.id}
                      data-diagnostic-check={check.id}
                      data-status={status}
                      className="flex items-center justify-between gap-3 border-b border-border/35 py-2 transition-colors duration-200 ease-[var(--ease-snappy)] last:border-b-0 motion-reduce:transition-none"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          key={status}
                          className={cn(
                            "inline-flex shrink-0 transition-colors duration-200 ease-[var(--ease-snappy)]",
                            STATUS_CLASS[status],
                            "motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]",
                          )}
                        >
                          <Icon
                            size={16}
                            weight="light"
                            aria-hidden="true"
                            className={cn(
                              running && status === "pending" && "animate-spin motion-reduce:animate-none",
                            )}
                          />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-sm text-foreground">{check.label}</span>
                          {check.detail ? (
                            <span className="block truncate text-xs text-muted-foreground">{check.detail}</span>
                          ) : null}
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-2">
                        {check.duration ? (
                          <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                            {check.duration}
                          </span>
                        ) : null}
                        <span className={cn("text-xs transition-colors duration-200 ease-[var(--ease-snappy)]", STATUS_CLASS[status])}>
                          {STATUS_WORD[status]}
                          {status === "pending" && !running ? "…" : ""}
                        </span>
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      )}

      {children}
    </div>
  )
}

export { DiagnosticsPanelPro }
