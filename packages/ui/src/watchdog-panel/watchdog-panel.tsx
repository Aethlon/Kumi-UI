import {
  CircleCheckIcon as CheckCircle,
  ClockIcon as Clock,
  QuestionIcon as Question,
  TriangleAlertIcon as Warning,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { watchdogPanelVariants, type WatchdogPanelVariantProps } from "./watchdog-panel.variants"
import type { WatchdogPanelProps, WatchdogStatus } from "./watchdog-panel.types"

const STATUS_ICON: Record<WatchdogStatus, typeof CheckCircle> = {
  healthy: CheckCircle,
  degraded: Warning,
  down: XCircle,
  unknown: Question,
}

const STATUS_CLASS: Record<WatchdogStatus, string> = {
  healthy: "text-rx-emerald",
  degraded: "text-rx-amber",
  down: "text-rx-rose",
  unknown: "text-muted-foreground",
}

const STATUS_WORD: Record<WatchdogStatus, string> = {
  healthy: "Healthy",
  degraded: "Degraded",
  down: "Down",
  unknown: "Unknown",
}

function WatchdogPanel({
  className,
  variant = "default",
  size = "md",
  title = "Watchdog",
  checks = [],
  onCheckNow,
  disabled = false,
  children,
  ...props
}: WatchdogPanelProps & WatchdogPanelVariantProps) {
  const healthy = checks.filter((check) => check.status === "healthy").length
  const degraded = checks.filter((check) => check.status === "degraded").length
  const down = checks.filter((check) => check.status === "down").length

  return (
    <div
      data-slot="watchdog-panel"
      className={cn(watchdogPanelVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="truncate text-sm text-foreground">{title}</span>
          <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            <span
              key={`${healthy}-${degraded}-${down}`}
              className="inline-block animate-[s02-item-in_0.24s_var(--ease-snappy)_both] motion-reduce:animate-none"
            >
              {`${healthy} HEALTHY${degraded > 0 ? ` · ${degraded} DEGRADED` : ""}${down > 0 ? ` · ${down} DOWN` : ""}`}
            </span>
          </span>
        </div>
        {down > 0 ? (
          <Badge key="down" variant="outline" className="shrink-0 bg-rx-rose/10 font-dotmatrix text-[0.65rem] text-rx-rose [animation:s02-item-in_0.24s_var(--ease-snappy)_both] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:animate-none">
            {`${down} DOWN`}
          </Badge>
        ) : degraded > 0 ? (
          <Badge key="degraded" variant="outline" className="shrink-0 bg-rx-amber/10 font-dotmatrix text-[0.65rem] text-rx-amber [animation:s02-item-in_0.24s_var(--ease-snappy)_both] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:animate-none">
            {`${degraded} DEGRADED`}
          </Badge>
        ) : checks.length > 0 ? (
          <Badge key="healthy" variant="outline" className="shrink-0 bg-rx-emerald/10 font-dotmatrix text-[0.65rem] text-rx-emerald [animation:s02-item-in_0.24s_var(--ease-snappy)_both] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:animate-none">
            ALL HEALTHY
          </Badge>
        ) : null}
      </div>

      {checks.length === 0 ? (
        <p className="animate-[s02-item-in_0.24s_var(--ease-snappy)_both] rounded-lg border border-border/35 bg-muted/40 px-3 py-4 text-sm text-muted-foreground motion-reduce:animate-none">
          No watchdog checks configured.
        </p>
      ) : (
        <ul className="s02-list-in flex flex-col">
          {checks.map((check) => {
            const Icon = STATUS_ICON[check.status]
            return (
              <li
                key={check.id}
                data-watchdog-check={check.id}
                data-status={check.status}
                className="flex items-center justify-between gap-3 border-b border-border/35 py-2 transition-colors duration-200 ease-[var(--ease-snappy)] last:border-b-0 hover:bg-muted/20 motion-reduce:transition-none"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span key={check.status} className="inline-flex shrink-0 animate-[s02-item-in_0.24s_var(--ease-snappy)_both] motion-reduce:animate-none">
                    <Icon size={16} weight="light" aria-hidden="true" className={cn("shrink-0 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", STATUS_CLASS[check.status])} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm text-foreground">{check.label}</span>
                    <span className="flex flex-wrap items-center gap-x-1.5 text-xs text-muted-foreground">
                      {check.lastRun ? (
                        <span className="flex items-center gap-1">
                          <Clock size={12} weight="light" aria-hidden="true" className="shrink-0" />
                          <span className="font-dotmatrix tabular-nums">{check.lastRun}</span>
                        </span>
                      ) : null}
                      {check.interval ? <span className="font-dotmatrix tabular-nums">{check.interval}</span> : null}
                      {check.detail ? <span className="min-w-0 truncate">{check.detail}</span> : null}
                    </span>
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="text-xs text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none">{STATUS_WORD[check.status]}</span>
                  {onCheckNow ? (
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      disabled={disabled}
                      onClick={() => onCheckNow(check.id)}
                      aria-label={`Check now: ${check.label}`}
                      className="shrink-0 max-sm:min-h-11"
                    >
                      Check now
                    </Button>
                  ) : null}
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

export { WatchdogPanel }
