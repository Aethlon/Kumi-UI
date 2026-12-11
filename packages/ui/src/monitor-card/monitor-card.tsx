import type * as React from "react"
import { RefreshCwIcon as ArrowsClockwise, ActivityIcon as Pulse } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"

export const monitorCardVariants = cva(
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

export type MonitorCardVariantProps = VariantProps<typeof monitorCardVariants>

export type MonitorCardStatus = "up" | "down" | "degraded" | "paused"

export interface MonitorCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: string
  target?: string
  status?: MonitorCardStatus
  /** Uptime percent over the window, e.g. 99.98. */
  uptime?: number
  latencyMs?: number
  lastChecked?: string
  intervalLabel?: string
  onCheckNow?: () => void
}

const STATUS_LABEL: Record<MonitorCardStatus, string> = {
  up: "UP",
  down: "DOWN",
  degraded: "DEGRADED",
  paused: "PAUSED",
}

const STATUS_DOT: Record<MonitorCardStatus, string> = {
  up: "bg-rx-emerald",
  down: "bg-rx-rose",
  degraded: "bg-rx-amber",
  paused: "bg-muted-foreground/60",
}

const STATUS_TEXT: Record<MonitorCardStatus, string> = {
  up: "text-rx-emerald",
  down: "text-rx-rose",
  degraded: "text-rx-amber",
  paused: "text-muted-foreground",
}

function MonitorCard({
  name = "API health check",
  target,
  status = "up",
  uptime,
  latencyMs,
  lastChecked,
  intervalLabel,
  onCheckNow,
  variant,
  size,
  className,
  ...props
}: MonitorCardProps & MonitorCardVariantProps) {
  const metrics: { label: string; value: string }[] = []
  if (uptime !== undefined) metrics.push({ label: "UPTIME", value: `${uptime.toFixed(2)}%` })
  if (latencyMs !== undefined) metrics.push({ label: "LATENCY", value: `${Math.round(latencyMs)} MS` })
  if (lastChecked) metrics.push({ label: "CHECKED", value: lastChecked })
  if (intervalLabel) metrics.push({ label: "INTERVAL", value: intervalLabel })

  return (
    <div
      data-slot="monitor-card"
      data-status={status}
      className={cn(monitorCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-2">
        <Pulse size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{name}</p>
        <Badge
          variant="outline"
          className={cn(
            "shrink-0 font-dotmatrix transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            STATUS_TEXT[status],
          )}
        >
          <span
            aria-hidden
            className={cn(
              "size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              STATUS_DOT[status],
            )}
          />
          {STATUS_LABEL[status]}
        </Badge>
      </div>

      {metrics.length > 0 ? (
        <dl className="flex flex-wrap gap-x-5 gap-y-2">
          {metrics.map((m) => (
            <div key={m.label} className="flex flex-col">
              <dt className="font-dotmatrix text-xs text-muted-foreground">{m.label}</dt>
              <dd className="font-dotmatrix text-sm whitespace-nowrap text-foreground tabular-nums">{m.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1">
        {target ? (
          <p className="min-w-0 truncate font-dotmatrix text-xs text-muted-foreground">{target}</p>
        ) : (
          <span />
        )}
        {onCheckNow ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onCheckNow}
            className="min-h-11 shrink-0 active:scale-[0.98] sm:min-h-0"
          >
            <ArrowsClockwise size={14} weight="light" aria-hidden />
            Check now
          </Button>
        ) : null}
      </div>
    </div>
  )
}

export { MonitorCard }
