import {
  ClockCountdownIcon as ClockCountdown,
  PauseIcon as Pause,
  PlayIcon as Play,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cronCardVariants, type CronCardVariantProps } from "./cron-card.variants"
import type { CronCardProps, CronCardTime } from "./cron-card.types"

const FIELD_LABELS = ["MIN", "HOUR", "DAY", "MONTH", "WEEKDAY"] as const

function formatTime(value: CronCardTime | undefined): string | null {
  if (value === undefined) return null
  const ms =
    value instanceof Date ? value.getTime() : typeof value === "string" ? Date.parse(value) : value
  if (!Number.isFinite(ms)) return null
  const date = new Date(ms)
  const hours = String(date.getHours()).padStart(2, "0")
  const minutes = String(date.getMinutes()).padStart(2, "0")
  return `${hours}:${minutes}`
}

function CronCard({
  className,
  variant = "default",
  size = "md",
  label = "Cron job",
  expression,
  human,
  nextRun,
  lastRun,
  enabled = true,
  onToggle,
  ...props
}: CronCardProps & CronCardVariantProps) {
  const fields = expression.trim().split(/\s+/).filter(Boolean)
  const next = formatTime(nextRun)
  const last = formatTime(lastRun)

  return (
    <div
      data-slot="cron-card"
      data-enabled={enabled || undefined}
      className={cn(cronCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start justify-between gap-2">
        <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <ClockCountdown
            size={16}
            weight="light"
            aria-hidden="true"
            className="shrink-0 text-brand"
          />
          <span className="truncate">{label}</span>
        </p>
        <div className="flex shrink-0 items-center gap-1.5">
          <Badge
            key={enabled ? "enabled" : "paused"}
            variant="outline"
            className={cn(
              "s02-pop-in font-dotmatrix text-xs transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              enabled ? "text-rx-emerald" : "text-muted-foreground",
            )}
          >
            {enabled ? "ENABLED" : "PAUSED"}
          </Badge>
          {onToggle ? (
            <Button
              type="button"
              size="icon-sm"
              className="min-h-11 min-w-11"
              variant="ghost"
              aria-label={enabled ? `Pause ${label}` : `Resume ${label}`}
              aria-pressed={!enabled}
              onClick={() => onToggle(!enabled)}
            >
              {enabled ? (
                <Pause size={16} weight="light" aria-hidden="true" />
              ) : (
                <Play size={16} weight="light" aria-hidden="true" />
              )}
            </Button>
          ) : null}
        </div>
      </div>

      {fields.length === 5 ? (
        <div className={cn("grid grid-cols-5 gap-1.5 transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", !enabled && "opacity-60")} aria-label={`Cron expression ${expression}`}>
          {fields.map((field, index) => (
            <div
              key={`${FIELD_LABELS[index]}-${index}`}
              className="flex min-w-0 flex-col items-center gap-0.5 rounded-lg border border-border/35 bg-muted/50 px-1 py-1.5 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            >
              <span className="max-w-full truncate font-dotmatrix text-xs text-foreground tabular-nums">
                {field}
              </span>
              <span className="font-dotmatrix text-xs text-muted-foreground">
                {FIELD_LABELS[index]}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p
          data-cron-expression=""
          className="w-fit max-w-full truncate rounded-lg border border-border/35 bg-muted/50 px-2.5 py-1.5 font-dotmatrix text-xs text-foreground tabular-nums"
        >
          {expression}
        </p>
      )}

      {human ? <p className="text-sm text-muted-foreground">{human}</p> : null}

      <div className="flex flex-wrap gap-x-4 gap-y-1">
        {next ? (
          <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            NEXT <span className="text-foreground">{next}</span>
          </p>
        ) : null}
        {last ? (
          <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            LAST <span className="text-foreground">{last}</span>
          </p>
        ) : null}
        {!next && !last ? (
          <p className="font-dotmatrix text-xs text-muted-foreground">NO RUNS RECORDED</p>
        ) : null}
      </div>
    </div>
  )
}

export { CronCard }
