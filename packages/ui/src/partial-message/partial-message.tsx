import { useReducedMotion } from "motion/react"

import { cn } from "@kumi/utils"

import { StreamingCursor } from "../streaming-cursor/streaming-cursor"
import { partialMessageVariants, type PartialMessageVariantProps } from "./partial-message.variants"
import type { PartialMessageProps } from "./partial-message.types"

function PartialMessage({
  text,
  label = "Still sending…",
  progress,
  showCursor = true,
  children,
  className,
  variant,
  size,
  ...props
}: PartialMessageProps & PartialMessageVariantProps) {
  const reduceMotion = useReducedMotion()
  const clamped = progress === undefined ? undefined : Math.min(100, Math.max(0, progress))

  return (
    <div
      data-slot="partial-message"
      data-state="partial"
      data-progress={clamped}
      role="status"
      aria-live="polite"
      className={cn(partialMessageVariants({ variant, size }), className)}
      {...props}
    >
      <p className="min-w-0 whitespace-pre-wrap break-words">
        {children ?? text}
        {showCursor ? <StreamingCursor size="sm" className="ml-1" /> : null}
      </p>
      {clamped !== undefined ? (
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(clamped)}
          aria-label={label}
          className="h-1 w-full overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-brand transition-[width] duration-300 ease-[var(--ease-smooth)]"
            style={{ width: `${clamped}%` }}
          />
        </div>
      ) : null}
      <p className="flex min-w-0 items-center gap-1.5 text-xs font-normal text-muted-foreground">
        <span
          aria-hidden
          className={cn("size-1.5 shrink-0 rounded-full bg-brand", !reduceMotion && "s02-breathe")}
        />
        <span className="truncate">{label}</span>
        {clamped !== undefined ? (
          <span className="ml-auto shrink-0 font-dotmatrix text-xs">{Math.round(clamped)}%</span>
        ) : null}
      </p>
    </div>
  )
}

export { PartialMessage }
