import { CalendarBlankIcon as CalendarBlank, PlayIcon as Play } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { scheduleCardVariants, type ScheduleCardVariantProps } from "./schedule-card.variants"
import type { ScheduleCardProps, ScheduleCardStatus } from "./schedule-card.types"

const STATUS_LABEL: Record<ScheduleCardStatus, string> = {
  scheduled: "Scheduled",
  running: "Running",
  done: "Done",
  failed: "Failed",
}

const STATUS_TONE: Record<ScheduleCardStatus, string> = {
  scheduled: "text-muted-foreground",
  running: "text-rx-emerald",
  done: "text-brand",
  failed: "text-rx-rose",
}

function ScheduleCard({
  className,
  variant = "default",
  size = "md",
  title = "Schedule",
  description,
  nextRun,
  lastRun,
  frequency,
  status = "scheduled",
  entries = [],
  onRunNow,
  ...props
}: ScheduleCardProps & ScheduleCardVariantProps) {
  return (
    <div
      data-slot="schedule-card"
      data-status={status}
      className={cn(scheduleCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
            <CalendarBlank
              size={16}
              weight="light"
              aria-hidden="true"
              className="shrink-0 text-brand"
            />
            <span className="truncate">{title}</span>
          </p>
          {description ? (
            <p className="truncate text-xs text-muted-foreground">{description}</p>
          ) : null}
        </div>
        <Badge
          variant="outline"
          key={status}
          className={cn(
            "shrink-0 font-dotmatrix text-xs transition-[background-color,color,border-color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            STATUS_TONE[status],
          )}
        >
          {STATUS_LABEL[status]}
        </Badge>
      </div>

      <dl className="flex flex-col gap-1.5">
        {nextRun ? (
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-xs text-muted-foreground">Next run</dt>
            <dd className="truncate font-dotmatrix text-xs text-foreground tabular-nums">
              {nextRun}
            </dd>
          </div>
        ) : null}
        {lastRun ? (
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-xs text-muted-foreground">Last run</dt>
            <dd className="truncate font-dotmatrix text-xs text-muted-foreground tabular-nums">
              {lastRun}
            </dd>
          </div>
        ) : null}
        {frequency ? (
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-xs text-muted-foreground">Runs</dt>
            <dd className="truncate text-xs text-foreground">{frequency}</dd>
          </div>
        ) : null}
        {!nextRun && !lastRun && !frequency ? (
          <p className="font-dotmatrix text-xs text-muted-foreground">NO RUNS RECORDED</p>
        ) : null}
      </dl>

      {entries.length > 0 ? (
        <ul className="s02-list-in flex flex-col gap-1.5" aria-label="Upcoming entries">
          {entries.map((entry) => (
            <li
              key={entry.id}
              data-entry={entry.id}
              className="flex min-w-0 items-baseline justify-between gap-3 rounded-lg border border-border/35 bg-muted/40 px-2.5 py-1.5"
            >
              <span className="truncate text-xs text-foreground">{entry.label}</span>
              <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                {entry.time}
              </span>
            </li>
          ))}
        </ul>
      ) : null}

      {onRunNow ? (
        <div>
          <Button type="button" size="sm" variant="outline" className="min-h-11 px-3.5" onClick={onRunNow}>
            <Play size={16} weight="light" aria-hidden="true" data-icon="inline-start" />
            Run now
          </Button>
        </div>
      ) : null}
    </div>
  )
}

export { ScheduleCard }
