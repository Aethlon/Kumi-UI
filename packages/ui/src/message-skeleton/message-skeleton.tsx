import { cn } from "@kumi/utils"

import { Skeleton } from "../skeleton/skeleton"
import { messageSkeletonVariants, type MessageSkeletonVariantProps } from "./message-skeleton.variants"
import type { MessageSkeletonProps } from "./message-skeleton.types"

const LINE_WIDTHS = ["w-full", "w-11/12", "w-3/4", "w-1/2", "w-2/3"] as const

const LINE_HEIGHT = { sm: "h-2.5", md: "h-3", lg: "h-3.5" } as const

function MessageSkeleton({
  lines = 2,
  showAvatar = true,
  showMeta = true,
  className,
  variant,
  align,
  size = "md",
  ...props
}: MessageSkeletonProps & MessageSkeletonVariantProps) {
  const count = Math.max(1, lines)

  return (
    <div
      data-slot="message-skeleton"
      data-align={align ?? "start"}
      data-lines={count}
      role="status"
      aria-busy="true"
      aria-label={props["aria-label"] ?? "Loading message"}
      className={cn(messageSkeletonVariants({ variant, align, size }), "s02-overlay-in", className)}
      {...props}
    >
      <div aria-hidden className="flex min-w-0 flex-1 items-start gap-2.5">
        {showAvatar ? <Skeleton className="size-8 shrink-0 rounded-lg" /> : null}
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div
            data-message-skeleton-bubble
            className="flex min-w-0 flex-col gap-2 rounded-2xl border border-border/35 bg-card px-3.5 py-3 shadow-[var(--shadow-surface)]"
          >
            {Array.from({ length: count }, (_, index) => (
              <Skeleton
                key={index}
                className={cn(LINE_HEIGHT[size ?? "md"], LINE_WIDTHS[index % LINE_WIDTHS.length], "rounded-full")}
              />
            ))}
          </div>
          {showMeta ? <Skeleton className="h-2.5 w-16 rounded-full" /> : null}
        </div>
      </div>
      <span className="sr-only">Loading message</span>
    </div>
  )
}

export { MessageSkeleton }
