import { motion, useReducedMotion } from "motion/react"

import { fadeUp, staggerContainer } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

interface ActivityEvent {
  time: string
  label: string
  actor?: string
  live?: boolean
}

function AgentActivityStream({
  events,
  className,
}: {
  events: ActivityEvent[]
  className?: string
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.ol
      data-slot="agent-activity-stream"
      aria-label="Agent activity"
      variants={reduceMotion ? undefined : staggerContainer}
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion ? undefined : "visible"}
      className={cn("relative flex w-full max-w-md flex-col gap-3.5 pl-1", className)}
    >
      <span aria-hidden className="absolute top-2.5 bottom-2.5 left-[7px] w-px bg-border/60" />
      {events.map((event, index) => (
        <motion.li
          key={index}
          variants={reduceMotion ? undefined : fadeUp}
          className="relative flex items-start gap-3 rounded-lg py-0.5 pl-6 pr-2 transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/30"
        >
          <span
            aria-hidden
            className={cn(
              "absolute top-2 left-0 size-[13px] rounded-full border transition-all duration-200",
              event.live
                ? "border-foreground bg-foreground shadow-[0_0_0_3px_color-mix(in_srgb,var(--foreground)_14%,transparent)] s02-breathe"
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
                  <span aria-hidden className="size-1 rounded-full bg-foreground" />
                ) : null}
                {event.actor}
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
