import { useReducedMotion } from "motion/react"

import { cn } from "@kumi/utils"

import { streamingCursorVariants, type StreamingCursorVariantProps } from "./streaming-cursor.variants"
import type { StreamingCursorProps } from "./streaming-cursor.types"

/* Loop classes stay in the DOM in every environment; `motion-reduce` (plus the
   global choreography guard) parks them, so the caret reads the same without
   depending on JavaScript media state. */
const ACTIVE_CLASS = {
  bar: "s02-breathe motion-reduce:animate-none",
  block: "s02-caret-blink motion-reduce:animate-none",
  underline: "s02-breathe motion-reduce:animate-none",
  dot: "s02-breathe motion-reduce:animate-none",
} as const

function StreamingCursor({
  cursor = "bar",
  tone,
  size,
  active = true,
  label,
  className,
  ...props
}: StreamingCursorProps & StreamingCursorVariantProps) {
  const reduceMotion = useReducedMotion()

  return (
    <span
      data-slot="streaming-cursor"
      data-cursor={cursor}
      data-motion={reduceMotion ? "reduced" : "animated"}
      data-active={active || undefined}
      data-parked={active ? undefined : true}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
      className={cn(
        streamingCursorVariants({ cursor, tone, size }),
        active && ACTIVE_CLASS[cursor ?? "bar"],
        className
      )}
      {...props}
    />
  )
}

export { StreamingCursor }
