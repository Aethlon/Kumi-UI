import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import {
  unreadDividerLineVariants,
  unreadDividerVariants,
  type UnreadDividerLineVariantProps,
  type UnreadDividerVariantProps,
} from "./unread-divider.variants"
import type { UnreadDividerProps } from "./unread-divider.types"

function UnreadDivider({
  count,
  label,
  markReadLabel = "Mark read",
  onMarkRead,
  variant,
  size,
  className,
  children,
  ...props
}: UnreadDividerProps & UnreadDividerVariantProps) {
  const safeCount = count && count > 0 ? Math.floor(count) : 0
  const text =
    children ??
    (safeCount > 0
      ? `${safeCount} unread ${safeCount === 1 ? "message" : "messages"}`
      : (label ?? "All caught up"))
  const ariaLabel =
    safeCount > 0
      ? `${safeCount} unread ${safeCount === 1 ? "message" : "messages"}`
      : (label ?? "No unread messages")

  return (
    <div
      data-slot="unread-divider"
      role="separator"
      aria-label={ariaLabel}
      data-count={safeCount}
      className={cn(unreadDividerVariants({ variant, size }), className)}
      {...props}
    >
      <span aria-hidden className={unreadDividerLineVariants({ variant: variant as UnreadDividerLineVariantProps["variant"] })} />
      <span
        data-slot="unread-divider-pill"
        className="inline-flex min-w-0 shrink-0 items-center gap-1.5 rounded-full border border-border/35 bg-card px-2.5 py-1 transition-colors duration-200 ease-[var(--ease-snappy)] group-hover/unread-divider:border-border/60 group-focus-within/unread-divider:border-border/60 motion-reduce:transition-none"
      >
        {safeCount > 0 ? (
          <span key={safeCount} data-slot="unread-divider-count" className="s02-pop-in inline-flex">
            <Badge variant="secondary" className="font-dotmatrix text-rx-rose" aria-hidden>
              {safeCount}
            </Badge>
          </span>
        ) : null}
        <span className="truncate">{text}</span>
        {safeCount > 0 && onMarkRead ? (
          <Button
            type="button"
            size="xs"
            variant="ghost"
            aria-label={markReadLabel}
            onClick={onMarkRead}
            className="min-h-11 shrink-0 transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-6"
          >
            {markReadLabel}
          </Button>
        ) : null}
      </span>
      <span aria-hidden className={unreadDividerLineVariants({ variant: variant as UnreadDividerLineVariantProps["variant"] })} />
    </div>
  )
}

export { UnreadDivider }
