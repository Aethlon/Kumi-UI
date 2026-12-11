import { AtIcon as At } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { mentionBadgeVariants, type MentionBadgeVariantProps } from "./mention-badge.variants"
import type { MentionBadgeProps } from "./mention-badge.types"

function MentionBadge({
  className, tone, size, count, label = "Mention", ariaLabel, showIcon = true, children, ...props
}: MentionBadgeProps & MentionBadgeVariantProps) {
  const display = children ?? (count !== undefined ? count : label)
  const text = ariaLabel ?? (count !== undefined ? `${count} ${count === 1 ? "mention" : "mentions"}` : "Mention")
  return (
    <span data-slot="mention-badge" className={cn("inline-flex shrink-0", className)} {...props}>
      <Badge key={String(display)} variant="default" aria-label={text} className={cn(mentionBadgeVariants({ tone, size }), "s02-pop-in rounded-full border-transparent")}>
        {showIcon ? <At size={12} weight="light" aria-hidden className="shrink-0" /> : null}
        {display}
      </Badge>
    </span>
  )
}

export { MentionBadge }
