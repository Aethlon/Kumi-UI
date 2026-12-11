import { CalendarBlankIcon as CalendarBlank } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { scheduleViewVariants, type ScheduleViewVariantProps } from "./schedule-view.variants"
import type {
  ScheduleViewDay,
  ScheduleViewJob,
  ScheduleViewJobStatus,
  ScheduleViewProps,
} from "./schedule-view.types"

const STATUS_DOT: Record<ScheduleViewJobStatus, string> = {
  scheduled: "bg-muted-foreground",
  running: "bg-rx-emerald",
  done: "bg-brand",
  failed: "bg-rx-rose",
}

const STATUS_LABEL: Record<ScheduleViewJobStatus, string> = {
  scheduled: "Scheduled",
  running: "Running",
  done: "Done",
  failed: "Failed",
}

function JobRow({
  job,
  dayIndex,
  onJobClick,
}: {
  job: ScheduleViewJob
  dayIndex: number
  onJobClick?: ScheduleViewProps["onJobClick"]
}) {
  const status = job.status ?? "scheduled"
  const interactive = Boolean(onJobClick)
  const classes =
    "flex min-h-11 w-full min-w-0 items-start gap-1.5 rounded-md border border-border/35 bg-muted/40 px-1.5 py-1 text-left transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
  const inner = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "mt-1 size-1.5 shrink-0 rounded-full transition-[background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          STATUS_DOT[status],
        )}
      />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-xs text-foreground">{job.title}</span>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {job.time} · {STATUS_LABEL[status]}
        </span>
      </span>
    </>
  )

  if (interactive) {
    return (
      <button type="button" className={classes} onClick={() => onJobClick?.(job, dayIndex)}>
        {inner}
      </button>
    )
  }
  return (
    <div className={classes} data-job-status={status}>
      {inner}
    </div>
  )
}

function ScheduleView({
  className,
  variant = "default",
  size = "md",
  title = "Schedule",
  weekLabel,
  days = [],
  onJobClick,
  emptyLabel = "No schedule",
  ...props
}: ScheduleViewProps & ScheduleViewVariantProps) {
  const totalJobs = days.reduce((sum, day) => sum + day.jobs.length, 0)

  return (
    <div
      data-slot="schedule-view"
      className={cn(scheduleViewVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <CalendarBlank size={16} weight="light" aria-hidden="true" className="shrink-0 text-brand" />
          <span className="truncate">{title}</span>
          {weekLabel ? (
            <span className="truncate font-dotmatrix text-xs text-muted-foreground">{weekLabel}</span>
          ) : null}
        </p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {totalJobs} JOBS
        </p>
      </div>

      {days.length === 0 ? (
        <p className="rounded-lg border border-border/35 bg-muted/40 px-3 py-4 text-center text-sm text-muted-foreground">
          {emptyLabel}
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4 xl:grid-cols-7">
          {days.map((day: ScheduleViewDay, dayIndex) => (
            <section
              key={`${day.day}-${dayIndex}`}
              data-day={day.day}
              aria-label={day.date ? `${day.day} ${day.date}` : day.day}
              className="flex min-w-0 flex-col gap-1.5 rounded-lg border border-border/35 bg-background/60 p-2"
            >
              <header className="flex items-baseline justify-between gap-2">
                <h3 className="font-dotmatrix text-xs text-foreground uppercase">{day.day}</h3>
                {day.date ? (
                  <span className="truncate font-dotmatrix text-xs text-muted-foreground tabular-nums">
                    {day.date}
                  </span>
                ) : null}
              </header>
              {day.jobs.length === 0 ? (
                <p className="text-xs text-muted-foreground">No jobs</p>
              ) : (
                day.jobs.map((job) => (
                  <JobRow key={job.id} job={job} dayIndex={dayIndex} onJobClick={onJobClick} />
                ))
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

export { ScheduleView }
