import { ArrowRight } from "@phosphor-icons/react"

import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

import { handoffTimelineVariants, type HandoffTimelineVariantProps } from "./handoff-timeline.variants"
import type { HandoffEvent, HandoffTimelineProps } from "./handoff-timeline.types"

const STATE_TONE: Record<NonNullable<HandoffEvent["state"]>, { word: string; className: string }> = {
  pending: { word: "pending", className: "text-muted-foreground" },
  accepted: { word: "accepted", className: "text-rx-emerald" },
  declined: { word: "declined", className: "text-rx-rose" },
}

/**
 * Chronological list of handoff events on a dotted spine: sender → receiver,
 * optional summary, dotmatrix time, and a written state word. Read-only —
 * pair with `handoff-panel` when a response is still awaited.
 */
function HandoffTimeline({
  title = "Handoffs",
  events,
  variant,
  className,
}: HandoffTimelineProps & HandoffTimelineVariantProps) {
  return (
    <section
      data-slot="handoff-timeline"
      aria-label={title}
      className={cn(handoffTimelineVariants({ variant }), className)}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {events.length} events
        </p>
      </div>

      {events.length > 0 ? (
        <ol className="relative grid gap-4">
          {events.map((event, index) => {
            const state = event.state ? STATE_TONE[event.state] : null
            return (
              <li key={event.id} className="relative flex gap-3">
                {index < events.length - 1 ? (
                  <span
                    aria-hidden
                    className="absolute top-3 left-[5px] h-[calc(100%-0.25rem)] w-px bg-border"
                  />
                ) : null}
                <span
                  aria-hidden
                  className={cn(
                    "mt-1.5 size-2.5 shrink-0 rounded-full border border-border/35",
                    event.state === "accepted" && "bg-rx-emerald",
                    event.state === "declined" && "bg-rx-rose",
                    (!event.state || event.state === "pending") && "bg-muted-foreground/60",
                  )}
                />
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-sm font-normal text-foreground">
                    <span>{event.from}</span>
                    <ArrowRight size={13} weight="light" className="shrink-0 text-muted-foreground" aria-hidden />
                    <span>{event.to}</span>
                    <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                      {event.time}
                    </span>
                    {state ? (
                      <Badge
                        variant="outline"
                        className={cn("font-dotmatrix text-[0.65rem]", state.className)}
                      >
                        {state.word}
                      </Badge>
                    ) : null}
                  </p>
                  {event.summary ? (
                    <p className="mt-0.5 text-sm font-normal text-muted-foreground">
                      {event.summary}
                    </p>
                  ) : null}
                </div>
              </li>
            )
          })}
        </ol>
      ) : (
        <p className="text-sm font-normal text-muted-foreground">No handoffs yet.</p>
      )}
    </section>
  )
}

export { HandoffTimeline }
