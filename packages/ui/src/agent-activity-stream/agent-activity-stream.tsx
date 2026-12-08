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
  if (reduceMotion) {
    return (
      <ol
        data-slot="agent-activity-stream"
        aria-label="Agent activity"
        className={cn("relative flex w-full max-w-md flex-col gap-4 pl-1", className)}
      >
        <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-border" />
        {events.map((event, index) => (
          <li key={index} className="relative flex items-baseline gap-3 pl-5">
            <span
              aria-hidden
              className={cn(
                "absolute top-1.5 left-0 size-[13px] rounded-full border bg-background",
                event.live ? "border-brand bg-brand s02-breathe" : "border-muted-foreground/40",
              )}
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-normal text-foreground">
                {event.label}
              </span>
              {event.actor ? (
                <span className="mt-0.5 block font-dotmatrix text-[0.65rem] text-muted-foreground">
                  {event.actor}
                </span>
              ) : null}
            </span>
            <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
              {event.time}
            </span>
          </li>
        ))}
      </ol>
    )
  }
  return (
    <motion.ol
      data-slot="agent-activity-stream"
      aria-label="Agent activity"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={cn("relative flex w-full max-w-md flex-col gap-4 pl-1", className)}
    >
      <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-border" />
      {events.map((event, index) => (
        <motion.li
          key={index}
          variants={fadeUp}
          className="relative flex items-baseline gap-3 pl-5"
        >
          <span
            aria-hidden
            className={cn(
              "absolute top-1.5 left-0 size-[13px] rounded-full border bg-background",
              event.live ? "border-brand bg-brand s02-breathe" : "border-muted-foreground/40",
            )}
          />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-normal text-foreground">
              {event.label}
            </span>
            {event.actor ? (
              <span className="mt-0.5 block font-dotmatrix text-[0.65rem] text-muted-foreground">
                {event.actor}
              </span>
            ) : null}
          </span>
          <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
            {event.time}
          </span>
        </motion.li>
      ))}
    </motion.ol>
  )
}

export { AgentActivityStream }
export type { ActivityEvent }
