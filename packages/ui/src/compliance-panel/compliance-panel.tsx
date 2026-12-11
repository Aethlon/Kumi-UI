import * as React from "react"
import {
  CircleCheckIcon as CheckCircle,
  ClockIcon as Clock,
  ShieldCheckIcon as ShieldCheck,
  ShieldWarningIcon as ShieldWarning,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { compliancePanelVariants, type CompliancePanelVariantProps } from "./compliance-panel.variants"
import type { ComplianceControl, CompliancePanelProps, ComplianceStatus } from "./compliance-panel.types"

type ComplianceFilter = "all" | ComplianceStatus

const FILTERS: { value: ComplianceFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pass", label: "Pass" },
  { value: "fail", label: "Fail" },
  { value: "warning", label: "Warning" },
  { value: "pending", label: "Pending" },
]

const STATUS_META: Record<
  ComplianceStatus,
  { label: string; badgeClass: string; iconClass: string }
> = {
  pass: {
    label: "Pass",
    badgeClass: "border-rx-emerald/30 bg-rx-emerald/15 text-rx-emerald",
    iconClass: "text-rx-emerald",
  },
  fail: {
    label: "Fail",
    badgeClass: "border-rx-rose/30 bg-rx-rose/15 text-rx-rose",
    iconClass: "text-rx-rose",
  },
  warning: {
    label: "Warning",
    badgeClass: "border-rx-amber/30 bg-rx-amber/15 text-rx-amber",
    iconClass: "text-rx-amber",
  },
  pending: {
    label: "Pending",
    badgeClass: "border-border/35 bg-muted/50 text-muted-foreground",
    iconClass: "text-muted-foreground",
  },
}

function StatusIcon({ status }: { status: ComplianceStatus }) {
  const className = cn("size-4 shrink-0", STATUS_META[status].iconClass)
  const props = { size: 16, weight: "light" as const, className, "aria-hidden": true }
  switch (status) {
    case "pass":
      return <CheckCircle {...props} />
    case "fail":
      return <XCircle {...props} />
    case "warning":
      return <ShieldWarning {...props} />
    default:
      return <Clock {...props} />
  }
}

function CompliancePanel({
  title = "Compliance controls",
  description,
  controls,
  onControlSelect,
  className,
  variant,
  size,
  ...props
}: CompliancePanelProps & CompliancePanelVariantProps) {
  const [filter, setFilter] = React.useState<ComplianceFilter>("all")
  const [selectedId, setSelectedId] = React.useState<string | null>(null)

  const passed = controls.filter((control) => control.status === "pass").length
  const failed = controls.filter((control) => control.status === "fail").length
  const score = controls.length > 0 ? Math.round((passed / controls.length) * 100) : 0
  const visible =
    filter === "all" ? controls : controls.filter((control) => control.status === filter)

  function select(control: ComplianceControl) {
    setSelectedId((prev) => (prev === control.id ? null : control.id))
    onControlSelect?.(control)
  }

  return (
    <div
      data-slot="compliance-panel"
      className={cn(compliancePanelVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
          <ShieldCheck size={18} weight="light" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-foreground">{title}</h3>
          {description ? (
            <p className="mt-0.5 text-xs font-normal text-muted-foreground">{description}</p>
          ) : null}
        </div>
        <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {passed}/{controls.length} PASS
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-label="Controls passing"
          aria-valuenow={score}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={cn(
              "h-full rounded-full transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              failed > 0 ? "bg-rx-amber" : "bg-rx-emerald",
            )}
            style={{ width: `${score}%` }}
          />
        </div>
        <p className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
          <span key={score} className="s02-overlay-in inline-block">
            SCORE {score}%{failed > 0 ? ` · ${failed} FAILING` : ""}
          </span>
        </p>
      </div>

      <div className="flex flex-wrap gap-1" role="group" aria-label="Filter controls by status">
        {FILTERS.map((item) => (
          <Button
            key={item.value}
            type="button"
            size="xs"
            variant={filter === item.value ? "secondary" : "ghost"}
            aria-pressed={filter === item.value}
            onClick={() => setFilter(item.value)}
            className="max-sm:min-h-11 font-dotmatrix text-[0.7rem]"
          >
            {item.label.toUpperCase()}
          </Button>
        ))}
      </div>

      {visible.length > 0 ? (
        <ul key={filter} className="s02-list-in flex flex-col divide-y divide-border/25">
          {visible.map((control) => {
            const meta = STATUS_META[control.status]
            const selected = selectedId === control.id
            return (
              <li key={control.id}>
                <button
                  type="button"
                  data-slot="compliance-control"
                  data-status={control.status}
                  data-active={selected || undefined}
                  aria-pressed={selected}
                  onClick={() => select(control)}
                  className={cn(
                    "flex min-h-11 w-full min-w-0 items-start gap-2.5 rounded-lg px-2 py-2 text-left outline-none transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent/70 active:scale-[0.99] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:active:scale-100",
                    selected && "bg-accent/70",
                  )}
                >
                  <StatusIcon status={control.status} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-normal text-foreground">
                      {control.label}
                    </span>
                    {control.detail ? (
                      <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                        {control.detail}
                      </span>
                    ) : null}
                    {control.framework ? (
                      <span className="mt-1 block font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
                        {control.framework}
                      </span>
                    ) : null}
                  </span>
                  <Badge variant="outline" className={cn("shrink-0 font-dotmatrix text-[0.65rem]", meta.badgeClass)}>
                    {meta.label.toUpperCase()}
                  </Badge>
                </button>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="rounded-lg bg-muted/40 px-3 py-4 text-center text-xs font-normal text-muted-foreground">
          {controls.length === 0
            ? "No controls to show yet."
            : `No ${filter} controls.`}
        </p>
      )}
    </div>
  )
}

export { CompliancePanel }
