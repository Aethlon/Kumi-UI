import * as React from "react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { timelineViewVariants, type TimelineViewVariantProps } from "./timeline-view.variants"
import type { TimelineViewEvent, TimelineViewEventStatus, TimelineViewProps } from "./timeline-view.types"

const STATUS_LABEL: Record<TimelineViewEventStatus, string> = {
  complete: "Complete",
  active: "Active",
  pending: "Pending",
  failed: "Failed",
}

const MARKER_CLASS: Record<TimelineViewEventStatus, string> = {
  complete: "border-transparent bg-foreground/40",
  active: "border-brand bg-brand",
  pending: "border-border/60 bg-muted",
  failed: "border-transparent bg-destructive",
}

/* TimelineView: a vertical event list; selecting an event shows its summary. */
function TimelineView({
  className,
  variant,
  size,
  events,
  title,
  label = "Timeline",
  selectedId,
  defaultSelectedId = null,
  onEventSelect,
  emptyMessage = "No events to show.",
  ...props
}: TimelineViewProps & TimelineViewVariantProps) {
  const [internalId, setInternalId] = React.useState<string | null>(defaultSelectedId)
  const activeId = selectedId !== undefined ? selectedId : internalId
  const activeEvent = events.find((event) => event.id === activeId) ?? null

  function select(event: TimelineViewEvent) {
    if (selectedId === undefined) setInternalId(event.id)
    onEventSelect?.(event)
  }

  const headingId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const hasHeading = Boolean(title)

  return (
    <div data-slot="timeline-view" className={cn(timelineViewVariants({ variant, size }), className)} {...props}>
      {hasHeading ? (
        <h3 id={headingId} className="px-4 pt-4 text-base font-semibold text-foreground">
          {title}
        </h3>
      ) : null}
      {events.length === 0 ? (
        <p className="px-4 py-6 text-sm font-normal text-muted-foreground">{emptyMessage}</p>
      ) : (
        <ol
          data-slot="timeline-view-list"
          aria-label={hasHeading ? undefined : label}
          aria-labelledby={hasHeading ? headingId : undefined}
          className="relative px-4 py-4"
        >
          {events.map((event, index) => {
            const status = event.status ?? "pending"
            const selected = event.id === activeId
            return (
              <li key={event.id} data-slot="timeline-view-item" data-status={status} className="relative pb-5 last:pb-0">
                {/* Center-to-center connector: marker is mt-1.5 size-3 inside px-2/py-2, so its center is 14px right / 20px down; rows stack with no gap, so h-full lands on the next center. */}
                {index < events.length - 1 ? (
                  <span aria-hidden data-rail className="absolute top-5 left-[13.5px] h-full w-px bg-border/40" />
                ) : null}
                <button
                  type="button"
                  onClick={() => select(event)}
                  aria-pressed={selected}
                  aria-label={`${event.title}${event.time ? ` at ${event.time}` : ""}`}
                  className={cn(
                    "flex min-h-11 w-full min-w-0 items-start gap-3 rounded-xl px-2 py-2 text-left outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent motion-reduce:transition-none",
                    selected && "bg-muted/50 active:bg-accent",
                  )}
                >
                  <span
                    aria-hidden
                    data-slot="timeline-view-marker"
                    className={cn(
                      "relative z-10 mt-1.5 size-3 shrink-0 rounded-full border transition-[transform,background-color,border-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none motion-reduce:transform-none",
                      MARKER_CLASS[status],
                      selected && "scale-110",
                      status === "active" && "s02-breathe",
                    )}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-sm font-normal text-foreground">{event.title}</span>
                      {event.time ? (
                        <span className="font-dotmatrix text-xs text-muted-foreground">{event.time}</span>
                      ) : null}
                      {event.status ? (
                        <Badge variant="outline" className="font-dotmatrix">
                          {STATUS_LABEL[status]}
                        </Badge>
                      ) : null}
                    </span>
                    {event.description ? (
                      <span className="mt-0.5 block text-sm font-normal text-muted-foreground">{event.description}</span>
                    ) : null}
                    {event.meta ? (
                      <span className="mt-1 block font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
                        {event.meta}
                      </span>
                    ) : null}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      )}
      <div
        data-slot="timeline-view-detail"
        aria-live="polite"
        className="border-t border-border/35 px-4 py-3 text-sm font-normal text-muted-foreground"
      >
        {activeEvent ? (
          <span
            key={activeEvent.id}
            className="s02-overlay-in block motion-reduce:animate-none"
          >
            <span className="font-semibold text-foreground">{activeEvent.title}</span>
            {activeEvent.description ? ` - ${activeEvent.description}` : null}
            {activeEvent.time ? <span className="font-dotmatrix text-xs"> ({activeEvent.time})</span> : null}
          </span>
        ) : (
          <span key="empty" className="s02-overlay-in block motion-reduce:animate-none">
            Select an event to see its summary.
          </span>
        )}
      </div>
    </div>
  )
}

export { TimelineView }
