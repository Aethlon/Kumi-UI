import { motion, useReducedMotion } from "motion/react"
import { CheckIcon as Check, ChecksIcon as Checks } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { easeSmooth, easeSnappy } from "../motion"
import { readingIndicatorVariants, type ReadingIndicatorVariantProps } from "./reading-indicator.variants"
import type { ReadingIndicatorProps, ReadingIndicatorStatus } from "./reading-indicator.types"

const DEFAULT_LABEL: Record<ReadingIndicatorStatus, string> = {
  sent: "Sent",
  delivered: "Delivered",
  seen: "Seen",
  typing: "Typing…",
}

function TypingDots() {
  const reduceMotion = useReducedMotion()
  return (
    <span
      aria-hidden
      data-slot="reading-indicator-typing"
      className="inline-flex h-4 shrink-0 items-center gap-1"
    >
      {[0, 1, 2].map((index) => (
        <motion.span
          key={index}
          className="size-1.5 rounded-full bg-muted-foreground"
          initial={false}
          animate={reduceMotion ? { opacity: 0.65 } : { y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { ...easeSmooth, duration: 1.15, repeat: Number.POSITIVE_INFINITY, repeatDelay: 0.2, delay: index * 0.14 }
          }
        />
      ))}
    </span>
  )
}

function StatusIcon({
  status,
  reduceMotion,
}: {
  status: ReadingIndicatorStatus
  reduceMotion: boolean | null
}) {
  const glyph =
    status === "typing" ? (
      <TypingDots />
    ) : status === "seen" ? (
      <Checks size={15} weight="light" className="shrink-0 text-brand" aria-hidden />
    ) : status === "delivered" ? (
      <Checks size={15} weight="light" className="shrink-0" aria-hidden />
    ) : (
      <Check size={14} weight="light" className="shrink-0" aria-hidden />
    )

  return (
    <motion.span
      data-icon-status={status}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={easeSnappy}
      className="inline-flex shrink-0 items-center justify-center"
    >
      {glyph}
    </motion.span>
  )
}

function ReadingIndicator({
  status = "seen",
  label,
  showLabel = true,
  timestamp,
  children,
  role = "status",
  className,
  variant,
  size,
  ...props
}: ReadingIndicatorProps & ReadingIndicatorVariantProps) {
  const reduceMotion = useReducedMotion()
  const text = label ?? DEFAULT_LABEL[status]
  return (
    <span
      data-slot="reading-indicator"
      data-state={status}
      data-motion={reduceMotion ? "reduced" : "animated"}
      role={role}
      aria-live="polite"
      aria-atomic="true"
      className={cn(readingIndicatorVariants({ variant, size }), className)}
      {...props}
    >
      <StatusIcon key={status} status={status} reduceMotion={reduceMotion} />
      {children ?? (
        <>
          {showLabel ? (
            <motion.span
              key={status}
              data-status-label={status}
              className="min-w-[6ch] truncate"
              initial={reduceMotion ? false : { opacity: 0, y: 2 }}
              animate={{ opacity: 1, y: 0 }}
              transition={easeSnappy}
            >
              {text}
            </motion.span>
          ) : (
            <span className="sr-only">{text}</span>
          )}
        </>
      )}
      {timestamp ? (
        <span className="shrink-0 font-dotmatrix text-xs tabular-nums text-muted-foreground">{timestamp}</span>
      ) : null}
    </span>
  )
}

export { ReadingIndicator }
