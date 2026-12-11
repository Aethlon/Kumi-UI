import type * as React from "react"

import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback, AvatarImage } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { inboxListItemVariants, type InboxListItemVariantProps } from "./inbox-list-item.variants"
import type { InboxListItemProps } from "./inbox-list-item.types"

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

function InboxListItem({
  className, variant, size, title, preview, time, avatarLabel, avatarSrc, avatarAlt, previewSender,
  unreadCount, hasUnread, selected, disabled, onSelect, onClick, pinned, kindLabel, children, ...props
}: InboxListItemProps & InboxListItemVariantProps) {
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
        {pinned ? (
          <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-accent ring-1 ring-border/35">
            <span aria-hidden className="size-1.5 rounded-full bg-brand" />
            <span className="sr-only">Pinned</span>
          </span>
        ) : null}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex min-w-0 items-center gap-2">
          <span data-slot="inbox-list-item-title" className="min-w-0 flex-1 truncate font-normal text-foreground">{title}</span>
          {time ? <span data-slot="inbox-list-item-time" className="shrink-0 font-dotmatrix text-[0.7rem] text-muted-foreground">{time}</span> : null}
        </span>
        <span className="flex min-w-0 items-center gap-2">
          <span data-slot="inbox-list-item-preview" className="min-w-0 flex-1 truncate text-muted-foreground">
            {kindLabel ? <span className="font-dotmatrix text-[0.65rem] tracking-wide text-brand uppercase">{kindLabel} \u00b7 </span> : null}{previewSender ? <span className="text-foreground/70">{previewSender}: </span> : null}
            {preview ?? children}
          </span>
          {showUnread ? (
            <Badge key={unreadCount} variant="default" className="s02-pop-in h-5 min-w-5 shrink-0 rounded-full bg-brand px-1.5 font-dotmatrix text-[0.65rem] text-brand-foreground hover:bg-brand">
              <span className="sr-only">Unread: </span>{unreadCount}
            </Badge>
          ) : hasUnread ? (
            <span aria-label="Unread" className="size-2 shrink-0 rounded-full bg-brand" />
          ) : null}
        </span>
      </span>
    </>
  )
  const classes = cn(inboxListItemVariants({ variant, size }), isSelected && "bg-accent", className)
  if (onSelect || onClick) {
    return (
      <button {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)} type="button" data-slot="inbox-list-item" data-selected={isSelected || undefined} disabled={disabled}
        aria-label={ariaLabel || undefined} aria-current={isSelected ? "true" : undefined}
        onClick={(event) => { onClick?.(event); onSelect?.() }} className={classes}>{content}</button>
    )
  }
  return (
    <div data-slot="inbox-list-item" data-selected={isSelected || undefined} aria-label={ariaLabel || undefined} onClick={onClick} className={classes} {...props}>{content}</div>
  )
}

export { InboxListItem }
