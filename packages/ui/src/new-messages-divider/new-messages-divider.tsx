import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import {
  newMessagesDividerPillVariants,
  newMessagesDividerVariants,
  type NewMessagesDividerVariantProps,
} from "./new-messages-divider.variants"
import type { NewMessagesDividerProps } from "./new-messages-divider.types"

function NewMessagesDivider({
  label = "New messages",
  count,
  variant,
  size,
  className,
  children,
  ...props
}: NewMessagesDividerProps & NewMessagesDividerVariantProps) {
  const unread = count === undefined ? undefined : Math.max(0, Math.floor(count))
  const accessibleLabel = unread ? `${label}, ${unread} unread` : label

  return (
    <div
      role="separator"
      aria-label={accessibleLabel}
      data-slot="new-messages-divider"
      data-count={unread ?? undefined}
      className={cn(newMessagesDividerVariants({ variant, size }), className)}
      {...props}
    >
      <span aria-hidden className="h-px min-w-0 flex-1 bg-border/35" />
      <span data-slot="new-messages-divider-pill" className={cn(newMessagesDividerPillVariants({ variant }))}>
        {children ?? label}
        {unread ? (
          <Badge
            key={unread}
            variant="outline"
            className="h-4 px-1 font-dotmatrix text-[0.6rem] tabular-nums animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            {unread > 99 ? "99+" : unread}
          </Badge>
        ) : null}
      </span>
      <span aria-hidden className="h-px min-w-0 flex-1 bg-border/35" />
    </div>
  )
}

export { NewMessagesDivider }
