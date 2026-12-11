import * as React from "react"
import { motion, useReducedMotion } from "motion/react"

import { cn } from "@kumi/utils"

import { easeSmooth } from "../motion"

/**
 * Three breathing dots plus an optional label. The dots use an eased tween
 * loop (no spring, no bounce keyframes); reduced-motion users get a static
 * row and the same accessible label.
 */
function TypingIndicator({
  label = "Agent is typing",
  showLabel = true,
  avatar,
  paused = false,
  className,
}: {
  label?: string
  /** Hide the text label while keeping it available to screen readers. */
  showLabel?: boolean
  /** Avatar or status dot rendered before the dots. */
  avatar?: React.ReactNode
  /** Freeze the dot wave (e.g. demo hover/handover). Additive; default false. */
  paused?: boolean
  className?: string
}) {
  const reduceMotion = useReducedMotion() ?? false
  const animated = !reduceMotion && !paused

  return (
    <div
      data-slot="typing-indicator"
      data-motion={paused ? "paused" : reduceMotion ? "static" : "animated"}
      data-paused={paused || undefined}
      role="status"
      aria-live="polite"
      className={cn(
        "s02-reveal inline-flex min-w-0 items-center gap-2.5",
        className
      )}
    >
      {avatar ? <span className="shrink-0">{avatar}</span> : null}
      <span
        aria-hidden
        data-slot="typing-indicator-dots"
        data-motion={animated ? "wave" : "static"}
        className="inline-flex h-4 shrink-0 items-center gap-1 rounded-full px-0.5"
      >
        {[0, 1, 2].map((index) => (
          <motion.span
            key={index}
            data-typing-dot
            className="size-1.5 rounded-full bg-muted-foreground"
            initial={false}
            animate={
              animated
                ? { y: [0, -3, 0], opacity: [0.4, 1, 0.4] }
                : { y: 0, opacity: 0.65 }
            }
            transition={
              animated
                ? {
                    ...easeSmooth,
                    duration: 1.15,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatDelay: 0.2,
                    delay: index * 0.14,
                  }
                : { duration: 0 }
            }
          />
        ))}
      </span>
      {showLabel && label ? (
        reduceMotion ? (
          <span data-slot="typing-indicator-label" data-motion="static" className="min-w-0 truncate text-sm font-normal text-muted-foreground">
            {label}
          </span>
        ) : (
          <motion.span
            key={label}
            data-slot="typing-indicator-label"
            data-motion="settle"
            className="min-w-0 truncate text-sm font-normal text-muted-foreground"
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            transition={easeSmooth}
          >
            {label}
          </motion.span>
        )
      ) : (
        <span className="sr-only">{label}</span>
      )}
    </div>
  )
}

export { TypingIndicator }
