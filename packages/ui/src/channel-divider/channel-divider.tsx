import { HashIcon as Hash } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import {
  channelDividerLineVariants,
  channelDividerVariants,
  type ChannelDividerLineVariantProps,
  type ChannelDividerVariantProps,
} from "./channel-divider.variants"
import type { ChannelDividerProps } from "./channel-divider.types"

function ChannelDivider({
  label,
  topic,
  memberCount,
  unreadCount,
  actionLabel,
  onAction,
  variant,
  size,
  className,
  children,
  ...props
}: ChannelDividerProps & ChannelDividerVariantProps) {
  const lineVariant = variant as ChannelDividerLineVariantProps["variant"]
  const safeUnread = unreadCount && unreadCount > 0 ? Math.floor(unreadCount) : 0
  const accessible = [
    `Channel ${label}`,
    topic,
    memberCount ? `${Math.floor(memberCount)} members` : null,
    safeUnread > 0 ? `${safeUnread} unread` : null,
  ]
    .filter(Boolean)
    .join(", ")

  return (
    <div
      data-slot="channel-divider"
      role="separator"
      aria-label={accessible}
      className={cn(channelDividerVariants({ variant, size }), className)}
      {...props}
    >
      <span aria-hidden className={channelDividerLineVariants({ variant: lineVariant })} />
      <span
        data-slot="channel-divider-pill"
        className="inline-flex min-w-0 max-w-full shrink items-center gap-1.5 rounded-full border border-border/35 bg-card px-2.5 py-1"
      >
        <Hash size={16} weight="light" aria-hidden className="shrink-0 text-brand" />
        <span className="truncate">{children ?? label}</span>
        {topic ? (
          <span className="hidden max-w-40 truncate text-muted-foreground min-[480px]:inline">
            {topic}
          </span>
        ) : null}
        {memberCount ? (
          <span className="font-dotmatrix shrink-0 text-xs text-muted-foreground">
            {Math.floor(memberCount)}
          </span>
        ) : null}
        {safeUnread > 0 ? (
          <Badge variant="secondary" className="font-dotmatrix text-rx-rose" aria-hidden>
            {/* Keyed by count: a changed total re-pops so the delta reads. */}
            <span key={safeUnread} className="s02-check-pop inline-block">
              {safeUnread}
            </span>
          </Badge>
        ) : null}
        {onAction && actionLabel ? (
          <Button
            type="button"
            size="xs"
            variant="outline"
            aria-label={`${actionLabel} channel ${label}`}
            onClick={onAction}
            className="shrink-0"
          >
            {actionLabel}
          </Button>
        ) : null}
      </span>
      <span aria-hidden className={channelDividerLineVariants({ variant: lineVariant })} />
    </div>
  )
}

export { ChannelDivider }
