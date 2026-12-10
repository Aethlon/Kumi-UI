import { useReducedMotion } from "motion/react"

import { cn } from "@kumi/utils"

import { streamingCursorVariants, type StreamingCursorVariantProps } from "./streaming-cursor.variants"
import type { StreamingCursorProps } from "./streaming-cursor.types"

const ACTIVE_CLASS = {
  bar: "s02-breathe",
  block: "s02-caret-blink",
  underline: "s02-breathe",
  dot: "s02-breathe",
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
  const animating = active && !reduceMotion

  return (
    <span
      data-slot="streaming-cursor"
      data-cursor={cursor}
      data-active={animating || undefined}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
      className={cn(
        streamingCursorVariants({ cursor, tone, size }),
        animating && ACTIVE_CLASS[cursor ?? "bar"],
        className
      )}
      {...props}
    />
  )
}

export { StreamingCursor }
