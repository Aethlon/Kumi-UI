import * as React from "react"
import { motion, useReducedMotion, type Variants } from "motion/react"

import { easeSnappy } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

interface ActivityEvent {
  time: string
  label: string
  actor?: string
  live?: boolean
}

/* Stagger capped at 300ms total so a long stream still settles quickly. */
const eventVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: easeSnappy },
}

function AgentActivityStream({
  events,
  className,
}: {
  events: ActivityEvent[]
  className?: string
}) {
  const reduceMotion = useReducedMotion()
  const containerVariants = React.useMemo<Variants>(
    () => ({
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { staggerChildren: Math.min(0.07, 0.3 / Math.max(events.length, 1)) },
      },
    }),
    [events.length],
  )

  return (
    <motion.ol
      data-slot="agent-activity-stream"
      aria-label="Agent activity"
      variants={reduceMotion ? undefined : containerVariants}
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion ? undefined : "visible"}
      className={cn("relative flex w-full max-w-md flex-col gap-3.5 pl-1", className)}
    >
      {events.map((event, index) => (
        <motion.li
          key={`${event.time}-${index}`}
          variants={reduceMotion ? undefined : eventVariants}
          data-live={event.live || undefined}
          data-running={event.live || undefined}
          className="group relative flex min-w-0 items-start gap-3 rounded-lg py-0.5 pr-2 pl-6 transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/30 focus-within:bg-muted/30"
        >
          {/* Center-to-center connector: dot is top-2 size-[13px], so its center is 14.5px down / 6.5px right of the row edge; +0.875rem crosses the gap-3.5 row gap. */}
          {index < events.length - 1 ? (
            <span aria-hidden data-rail className="absolute top-[14.5px] left-[6px] h-[calc(100%+0.875rem)] w-px bg-border/60" />
          ) : null}
          <span
            aria-hidden
            data-live={event.live || undefined}
            className={cn(
              "absolute top-2 left-0 size-[13px] rounded-full border transition-[background-color,border-color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              event.live
                ? "border-rx-sky bg-rx-sky shadow-[0_0_0_3px_color-mix(in_srgb,var(--rx-sky)_18%,transparent)] s02-breathe"
                : "border-border bg-card",
            )}
          />
          <span className="min-w-0 flex-1">
            <span className="block text-sm leading-snug font-normal text-foreground">
              {event.label}
            </span>
            {event.actor ? (
              <span className="mt-1 inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] tracking-wider text-muted-foreground uppercase">
                {event.live ? (
                  <span aria-hidden className="size-1 rounded-full bg-rx-sky" />
                ) : null}
                {event.actor}
                {event.live ? <span className="sr-only">(live)</span> : null}
              </span>
            ) : null}
          </span>
          <span className="shrink-0 pt-0.5 font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {event.time}
          </span>
        </motion.li>
      ))}
    </motion.ol>
  )
}

export { AgentActivityStream }
export type { ActivityEvent }
