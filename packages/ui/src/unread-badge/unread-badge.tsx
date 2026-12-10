import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { unreadBadgeVariants, type UnreadBadgeVariantProps } from "./unread-badge.variants"
import type { UnreadBadgeProps } from "./unread-badge.types"

function UnreadBadge({
  className, tone, size, shape, count, maxCount = 99, dot, label, children, ...props
}: UnreadBadgeProps & UnreadBadgeVariantProps) {
  const isDot = shape === "dot" || dot
  if (isDot) {
    const text = label ?? "Unread"
    return (
      <span data-slot="unread-badge" data-shape="dot" className={cn("inline-flex shrink-0 items-center", className)} {...props}>
        <span aria-hidden className={cn(unreadBadgeVariants({ tone, size, shape: "dot" }))} />
        <span className="sr-only">{text}</span>
      </span>
    )
  }
  if (children == null && (count === undefined || count <= 0)) return null
  const display = children ?? (count !== undefined && count > maxCount ? `${maxCount}+` : count)
  const text = label ?? (count !== undefined ? `${count} unread messages` : "Unread")
  return (
    <span data-slot="unread-badge" className={cn("inline-flex shrink-0", className)} {...props}>
      <Badge variant="default" aria-label={text} className={cn(unreadBadgeVariants({ tone, size, shape }), "border-transparent hover:bg-brand")}>
        {display}
      </Badge>
    </span>
  )
}

export { UnreadBadge }
