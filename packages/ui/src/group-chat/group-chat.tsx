import { SettingsIcon as Gear, UsersIcon as Users } from "@kumi/icons"
import { cn } from "@kumi/utils"

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import {
  groupChatFallbackVariants,
  groupChatVariants,
  type GroupChatVariantProps,
} from "./group-chat.variants"
import type { GroupChatMember, GroupChatProps } from "./group-chat.types"

function initialsFor(member: GroupChatMember): string {
  if (member.initials) return member.initials
  return member.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("")
}

function GroupChat({
  name,
  topic,
  members,
  memberCount,
  onlineCount,
  unreadCount,
  maxMembers = 4,
  onSettings,
  onMembers,
  variant,
  size,
  className,
  children,
  ...props
}: GroupChatProps & GroupChatVariantProps) {
  const all = members ?? []
  const totalMembers = memberCount ?? all.length
  const limit =
    typeof maxMembers === "number" && maxMembers > 0 ? Math.floor(maxMembers) : undefined
  const visible = limit !== undefined ? all.slice(0, limit) : all
  const hidden = Math.max(0, totalMembers - visible.length)
  const safeUnread = unreadCount && unreadCount > 0 ? Math.floor(unreadCount) : 0
  const meta = [
    `${totalMembers} ${totalMembers === 1 ? "member" : "members"}`,
    onlineCount && onlineCount > 0 ? `${Math.floor(onlineCount)} online` : null,
    safeUnread > 0 ? `${safeUnread} unread` : null,
  ]
    .filter(Boolean)
    .join(" · ")
  const avatarSize = size === "sm" ? "sm" : "default"

  return (
    <div
      data-slot="group-chat"
      role="group"
      aria-label={`${name}, ${meta}`}
      className={cn(groupChatVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-3">
        {visible.length > 0 ? (
          <AvatarGroup
            data-slot="group-chat-stack"
            aria-label={`${totalMembers} members`}
            className="shrink-0"
          >
            {visible.map((member) => (
              <Avatar key={member.name} size={avatarSize} data-slot="group-chat-member">
                {member.src ? <AvatarImage src={member.src} alt={member.name} /> : null}
                <AvatarFallback
                  aria-label={member.name}
                  className={groupChatFallbackVariants({ tone: member.tone ?? "neutral" })}
                >
                  {initialsFor(member)}
                </AvatarFallback>
              </Avatar>
            ))}
            {hidden > 0 ? (
              <AvatarGroupCount
                data-slot="group-chat-overflow"
                aria-label={`${hidden} more members`}
                className="font-dotmatrix text-xs"
              >
                +{hidden}
              </AvatarGroupCount>
            ) : null}
          </AvatarGroup>
        ) : null}
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="flex min-w-0 items-center gap-1.5">
            <span className="truncate text-base font-normal text-foreground">{children ?? name}</span>
            {safeUnread > 0 ? (
              <Badge
                key={safeUnread}
                variant="secondary"
                className="s02-pop-in font-dotmatrix shrink-0 text-rx-rose"
                aria-hidden
              >
                {safeUnread}
              </Badge>
            ) : null}
          </span>
          <span className="font-dotmatrix truncate text-xs text-muted-foreground uppercase">
            {meta}
          </span>
          {topic ? (
            <span className="truncate text-xs font-normal text-muted-foreground">{topic}</span>
          ) : null}
        </span>
        <span className="flex shrink-0 items-center gap-0.5">
          {onMembers ? (
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              aria-label={`View members of ${name}`}
              onClick={onMembers}
              className="size-11 sm:size-8"
            >
              <Users size={16} weight="light" aria-hidden />
            </Button>
          ) : null}
          {onSettings ? (
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              aria-label={`Settings for ${name}`}
              onClick={onSettings}
              className="size-11 sm:size-8"
            >
              <Gear size={16} weight="light" aria-hidden />
            </Button>
          ) : null}
        </span>
      </div>
    </div>
  )
}

export { GroupChat }
