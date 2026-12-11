import type * as React from "react"

import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback, AvatarImage } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { chatListItemVariants, type ChatListItemVariantProps } from "./chat-list-item.variants"
import type { ChatListItemProps } from "./chat-list-item.types"

function initials(name?: string, label?: string) {
  if (label) return label
  if (!name) return "?"
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "?"
  )
}

function ChatListItem({
  className, variant, size, title, preview, time, avatarLabel, avatarSrc, avatarAlt, previewSender,
  unreadCount, hasUnread, selected, disabled, onSelect, onClick, presence, typingLabel, children, ...props
}: ChatListItemProps & ChatListItemVariantProps) {
  const isSelected = selected ?? variant === "selected"
  const showUnread = (unreadCount ?? 0) > 0
  const ariaLabel = [
    title,
    showUnread ? `${unreadCount} unread` : hasUnread ? "unread" : null,
    time,
  ].filter(Boolean).join(", ")
  const content = (
    <>
      <span className="relative shrink-0">
        <Avatar size="sm" className="size-9 rounded-lg ring-1 ring-border/35">
          {avatarSrc ? <AvatarImage src={avatarSrc} alt={avatarAlt ?? ""} className="rounded-lg" /> : null}
          <AvatarFallback className="rounded-lg bg-muted font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">{initials(title, avatarLabel)}</AvatarFallback>
        </Avatar>
        {presence ? (
          <span aria-label={presence} className={cn("absolute right-0 bottom-0 size-2.5 rounded-full ring-2 ring-background transition-[background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", presence === "online" ? "bg-rx-emerald" : presence === "away" ? "bg-rx-amber" : "bg-muted-foreground")} />
        ) : null}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex min-w-0 items-center gap-2">
          <span data-slot="chat-list-item-title" className="min-w-0 flex-1 truncate font-normal text-foreground">{title}</span>
          {time ? <span data-slot="chat-list-item-time" className="shrink-0 font-dotmatrix text-[0.7rem] text-muted-foreground">{time}</span> : null}
        </span>
        <span className="flex min-w-0 items-center gap-2">
          <span data-slot="chat-list-item-preview" className="min-w-0 flex-1 truncate text-muted-foreground">
            {!typingLabel && previewSender ? <span className="text-foreground/70">{previewSender}: </span> : null}
            {typingLabel ?? preview ?? children}
          </span>
          {showUnread ? (
            <Badge variant="default" className="h-5 min-w-5 shrink-0 rounded-full bg-brand px-1.5 font-dotmatrix text-[0.65rem] text-brand-foreground hover:bg-brand">
              <span className="sr-only">Unread: </span>
              {/* Keyed by count: a changed total re-pops so the delta reads. */}
              <span key={unreadCount} className="s02-check-pop inline-block">{unreadCount}</span>
            </Badge>
          ) : hasUnread ? (
            <span aria-label="Unread" className="size-2 shrink-0 rounded-full bg-brand" />
          ) : null}
        </span>
      </span>
    </>
  )
  const classes = cn(chatListItemVariants({ variant, size }), isSelected && "bg-accent", disabled && "opacity-60", className)
  if (onSelect) {
    return (
      <button {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)} type="button" data-slot="chat-list-item" data-selected={isSelected || undefined} disabled={disabled}
        aria-label={ariaLabel || undefined} aria-current={isSelected ? "true" : undefined}
        onClick={(event) => { onClick?.(event); onSelect() }} className={classes}>{content}</button>
    )
  }
  return (
    <div data-slot="chat-list-item" data-selected={isSelected || undefined} data-disabled={disabled || undefined} aria-label={ariaLabel || undefined} aria-disabled={disabled || undefined} onClick={onClick} className={classes} {...props}>{content}</div>
  )
}

export { ChatListItem }
