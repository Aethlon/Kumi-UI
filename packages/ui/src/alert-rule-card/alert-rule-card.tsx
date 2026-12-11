import type * as React from "react"
import { useState } from "react"
import { BellRingingIcon as BellRinging } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Switch } from "../switch/switch"

export const alertRuleCardVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-2 text-xs",
        default: "",
        lg: "gap-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type AlertRuleCardVariantProps = VariantProps<typeof alertRuleCardVariants>

export type AlertRuleSeverity = "page" | "warning" | "ticket"
export type AlertRuleOperator = ">" | ">=" | "<" | "<="

export interface AlertRuleCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  metric?: string
  operator?: AlertRuleOperator
  threshold?: number
  unit?: string
  /** Sustained-for caption, e.g. "5m". */
  duration?: string
  severity?: AlertRuleSeverity
  description?: string
  lastTriggered?: string
  enabled?: boolean
  defaultEnabled?: boolean
  onEnabledChange?: (enabled: boolean) => void
}

const SEVERITY_LABEL: Record<AlertRuleSeverity, string> = {
  page: "PAGE",
  warning: "WARNING",
  ticket: "TICKET",
}

const SEVERITY_CLASS: Record<AlertRuleSeverity, string> = {
  page: "text-rx-rose",
  warning: "text-rx-amber",
  ticket: "text-rx-sky",
}

function AlertRuleCard({
  title = "High p95 latency",
  metric = "p95 latency",
  operator = ">",
  threshold = 800,
  unit = "ms",
  duration,
  severity = "page",
  description,
  lastTriggered,
  enabled,
  defaultEnabled = true,
  onEnabledChange,
  variant,
  size,
  className,
  ...props
}: AlertRuleCardProps & AlertRuleCardVariantProps) {
  const [internalEnabled, setInternalEnabled] = useState(defaultEnabled)
  const isEnabled = enabled ?? internalEnabled

  const handleChange = (next: boolean) => {
    if (enabled === undefined) setInternalEnabled(next)
    onEnabledChange?.(next)
  }

  const conditionParts = [
    metric,
    operator,
    `${threshold}${unit ? ` ${unit}` : ""}`,
    ...(duration ? [`for ${duration}`] : []),
  ]

  return (
    <div
      data-slot="alert-rule-card"
      data-enabled={isEnabled}
      data-severity={severity}
      className={cn(alertRuleCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-2">
        <BellRinging size={16} weight="light" aria-hidden className="mt-0.5 shrink-0 text-muted-foreground" />
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</p>
        <Badge
          variant="outline"
          className={cn(
            "shrink-0 font-dotmatrix transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            SEVERITY_CLASS[severity],
          )}
        >
          {SEVERITY_LABEL[severity]}
        </Badge>
        <Switch
          aria-label={`Enable rule: ${title}`}
          checked={isEnabled}
          onCheckedChange={handleChange}
          className="mt-0.5 shrink-0"
        />
      </div>

      <div
        className={cn(
          "flex flex-wrap items-center gap-1.5 transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          !isEnabled && "opacity-50",
        )}
      >
        {conditionParts.map((part, i) => (
          <span
            key={`${part}-${i}`}
            className={cn(
              "inline-flex items-center rounded-md px-2 py-1 font-dotmatrix text-xs whitespace-nowrap tabular-nums",
              i === 1 || i === 2
                ? "bg-foreground text-background"
                : "bg-muted text-foreground",
            )}
          >
            {part}
          </span>
        ))}
      </div>

      {description ? (
        <p className="text-sm font-normal text-muted-foreground">{description}</p>
      ) : null}

      <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <p className="flex items-center gap-1.5">
          <span
            aria-hidden
            className={cn(
              "size-2 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              isEnabled ? "bg-rx-emerald" : "bg-muted-foreground/60",
            )}
          />
          <span className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
            {isEnabled ? "ENABLED" : "PAUSED"}
          </span>
        </p>
        {lastTriggered ? (
          <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
            LAST FIRED {lastTriggered}
          </p>
        ) : null}
      </div>

      <div
        data-slot="alert-rule-card-paused-note"
        aria-hidden={isEnabled || undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          isEnabled ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100",
        )}
      >
        <p className="overflow-hidden text-xs font-normal text-muted-foreground">
          Paused — this rule will not fire until it is enabled again.
        </p>
      </div>
    </div>
  )
}

export { AlertRuleCard }
