import type * as React from "react"
import { UsersIcon as Users } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback, AvatarImage } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { conversationPreviewVariants, type ConversationPreviewVariantProps } from "./conversation-preview.variants"
import type { ConversationPreviewProps } from "./conversation-preview.types"

function ConversationPreview({
  className, variant, size, title, preview, time, lastSender, participantCount,
  avatarLabel, avatarSrc, unreadCount, onSelect, onClick, children, ...props
}: ConversationPreviewProps & ConversationPreviewVariantProps) {
  const showUnread = (unreadCount ?? 0) > 0
  const content = (
    <>
      <Avatar size="default" className="size-10 shrink-0 rounded-lg ring-1 ring-border/35">
        {avatarSrc ? <AvatarImage src={avatarSrc} alt="" className="rounded-lg" /> : null}
        <AvatarFallback className="rounded-lg bg-muted font-dotmatrix text-xs tracking-wide text-muted-foreground">
          {avatarLabel ?? title?.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() ?? "").join("")}
        </AvatarFallback>
      </Avatar>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex min-w-0 items-center gap-2">
          <span className="min-w-0 flex-1 truncate text-foreground">{title}</span>
          {time ? <span className="shrink-0 font-dotmatrix text-[0.7rem] text-muted-foreground">{time}</span> : null}
        </span>
        <span className="line-clamp-2 min-w-0 wrap-break-word text-muted-foreground">
          {lastSender ? <span className="text-foreground/70">{lastSender}: </span> : null}
          {preview ?? children}
        </span>
        <span className="flex min-w-0 items-center gap-2">
          {participantCount !== undefined ? (
            <span className="inline-flex items-center gap-1 font-dotmatrix text-[0.7rem] text-muted-foreground">
              <Users size={13} weight="light" aria-hidden /> {participantCount} participants
            </span>
          ) : null}
          {showUnread ? (
            <Badge variant="default" className="h-5 min-w-5 shrink-0 rounded-full bg-brand px-1.5 font-dotmatrix text-[0.65rem] text-brand-foreground hover:bg-brand"><span className="sr-only">unread </span>{unreadCount}</Badge>
          ) : null}
        </span>
      </span>
    </>
  )
  const classes = cn(conversationPreviewVariants({ variant, size }), className)
  if (onSelect) {
    return <button {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)} type="button" data-slot="conversation-preview" aria-label={[title, showUnread ? `${unreadCount} unread` : null].filter(Boolean).join(", ") || undefined} onClick={(event) => { onClick?.(event); onSelect() }} className={classes}>{content}</button>
  }
  return <div data-slot="conversation-preview" onClick={onClick} className={classes} {...props}>{content}</div>
}

export { ConversationPreview }
