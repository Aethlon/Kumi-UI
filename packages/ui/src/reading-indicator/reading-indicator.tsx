import { motion, useReducedMotion } from "motion/react"
import { Check, Checks } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { easeSmooth } from "../motion"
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
    <span aria-hidden className="inline-flex h-4 shrink-0 items-center gap-1">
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

function StatusIcon({ status }: { status: ReadingIndicatorStatus }) {
  if (status === "typing") return <TypingDots />
  if (status === "seen") return <Checks size={15} weight="light" className="shrink-0 text-brand" aria-hidden />
  if (status === "delivered") return <Checks size={15} weight="light" className="shrink-0" aria-hidden />
  return <Check size={14} weight="light" className="shrink-0" aria-hidden />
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
  const text = label ?? DEFAULT_LABEL[status]
  return (
    <span
      data-slot="reading-indicator"
      data-state={status}
      role={role}
      aria-live="polite"
      className={cn(readingIndicatorVariants({ variant, size }), className)}
      {...props}
    >
      <StatusIcon status={status} />
      {children ?? (
        <>
          {showLabel ? (
            <span className="min-w-0 truncate">{text}</span>
          ) : (
            <span className="sr-only">{text}</span>
          )}
        </>
      )}
      {timestamp ? (
        <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">{timestamp}</span>
      ) : null}
    </span>
  )
}

export { ReadingIndicator }
