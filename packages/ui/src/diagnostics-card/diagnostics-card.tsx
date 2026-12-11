import * as React from "react"
import {
  CircleCheckIcon as CheckCircle,
  Loader2Icon as CircleNotch,
  TriangleAlertIcon as Warning,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { diagnosticsCardVariants, type DiagnosticsCardVariantProps } from "./diagnostics-card.variants"
import type { DiagnosticCheck, DiagnosticStatus, DiagnosticsCardProps } from "./diagnostics-card.types"

const DEFAULT_CHECKS: DiagnosticCheck[] = [
  { id: "api", label: "API reachable", status: "pass", detail: "42 ms" },
  { id: "db", label: "Database", status: "pass", detail: "Primary · healthy" },
  { id: "queue", label: "Queue depth", status: "warn", detail: "128 jobs waiting" },
  { id: "storage", label: "Object storage", status: "pass", detail: "12.4 GB free" },
]

const STATUS_ICON: Record<DiagnosticStatus, typeof CheckCircle> = {
  pass: CheckCircle,
  fail: XCircle,
  warn: Warning,
  pending: CircleNotch,
}

const STATUS_CLASS: Record<DiagnosticStatus, string> = {
  pass: "text-rx-emerald",
  fail: "text-rx-rose",
  warn: "text-rx-amber",
  pending: "text-muted-foreground",
}

const STATUS_WORD: Record<DiagnosticStatus, string> = {
  pass: "Pass",
  fail: "Fail",
  warn: "Warn",
  pending: "Pending",
}

function DiagnosticsCard({
  className,
  variant = "default",
  size = "md",
  title = "Diagnostics",
  checks = DEFAULT_CHECKS,
  runDurationMs = 650,
  onRunComplete,
  disabled = false,
  children,
  ...props
}: DiagnosticsCardProps & DiagnosticsCardVariantProps) {
  const [running, setRunning] = React.useState(false)
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const checksRef = React.useRef(checks)
  checksRef.current = checks
  const onRunCompleteRef = React.useRef(onRunComplete)
  onRunCompleteRef.current = onRunComplete

  React.useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    },
    [],
  )

  const run = React.useCallback(() => {
    if (disabled || running) return
    setRunning(true)
    timerRef.current = setTimeout(() => {
      timerRef.current = null
      setRunning(false)
      onRunCompleteRef.current?.(checksRef.current)
    }, Math.max(0, runDurationMs))
  }, [disabled, runDurationMs, running])

  const counts = React.useMemo(() => {
    const next: Record<DiagnosticStatus, number> = { pass: 0, fail: 0, warn: 0, pending: 0 }
    for (const check of checks) next[check.status] += 1
    return next
  }, [checks])

  const summary = running
    ? "RUNNING"
    : `${counts.pass} PASS · ${counts.warn} WARN · ${counts.fail} FAIL`

  return (
    <div
      data-slot="diagnostics-card"
      data-running={running || undefined}
      className={cn(diagnosticsCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-sm text-foreground">{title}</span>
          <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {summary}
          </span>
        </div>
        <button
          type="button"
          disabled={disabled || running || checks.length === 0}
          onClick={run}
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md border border-border/35 bg-background px-3 py-1.5 text-sm text-foreground transition-[color,background-color,transform,opacity] duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none"
        >
          <CircleNotch
            size={16}
            weight="light"
            aria-hidden="true"
            className={cn(running && "animate-spin motion-reduce:animate-none")}
          />
          {running ? "Running" : "Run checks"}
        </button>
      </div>

      {checks.length === 0 ? (
        <p className="rounded-lg border border-border/35 bg-muted/40 px-3 py-4 text-sm text-muted-foreground">
          No checks configured.
        </p>
      ) : (
        <ul className="s02-list-in flex flex-col">
          {checks.map((check) => {
            const status: DiagnosticStatus = running ? "pending" : check.status
            const Icon = STATUS_ICON[status]
            return (
              <li
                key={check.id}
                data-diagnostic-check={check.id}
                data-status={status}
                className="flex items-center justify-between gap-3 border-b border-border/35 py-2 transition-colors duration-200 ease-[var(--ease-snappy)] last:border-b-0 motion-reduce:transition-none"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Icon
                    size={16}
                    weight="light"
                    aria-hidden="true"
                    className={cn("transition-[color,opacity,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", STATUS_CLASS[status], running && status === "pending" && "animate-spin motion-reduce:animate-none")}
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-sm text-foreground">{check.label}</span>
                    {check.detail ? (
                      <span className="block truncate text-xs text-muted-foreground">{check.detail}</span>
                    ) : null}
                  </span>
                </span>
                <span className={cn("shrink-0 text-xs transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", STATUS_CLASS[status])}>
                  {STATUS_WORD[status]}
                  {status === "pending" && !running ? "…" : ""}
                </span>
              </li>
            )
          })}
        </ul>
      )}

      {children}
    </div>
  )
}

export { DiagnosticsCard }
