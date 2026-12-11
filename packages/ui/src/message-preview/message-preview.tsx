import type * as React from "react"
import { CheckIcon as Check, ChecksIcon as Checks, PaperclipIcon as Paperclip } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { messagePreviewVariants, type MessagePreviewVariantProps } from "./message-preview.variants"
import type { MessagePreviewProps } from "./message-preview.types"

function MessagePreview({
  className, variant, size, sender, preview, time, avatarLabel, readState, hasAttachment,
  unreadCount, onSelect, onClick, children, ...props
}: MessagePreviewProps & MessagePreviewVariantProps) {
  const showUnread = (unreadCount ?? 0) > 0
  const interactive = onSelect !== undefined || onClick !== undefined
  const receiptLabel = readState === "read" ? "Read" : readState === "delivered" ? "Delivered" : readState === "sent" ? "Sent" : undefined
  const content = (
    <>
      <Avatar size="sm" className="size-8 shrink-0 rounded-lg ring-1 ring-border/35">
        <AvatarFallback className="rounded-lg bg-muted font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground">
          {avatarLabel ?? sender?.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() ?? "").join("")}
        </AvatarFallback>
      </Avatar>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex min-w-0 items-center gap-1.5">
          {sender ? <span className="min-w-0 truncate text-foreground/85">{sender}</span> : null}
          {hasAttachment ? <Paperclip size={13} weight="light" className="shrink-0 text-muted-foreground" aria-label="Has attachment" /> : null}
          {time ? <span className="ml-auto shrink-0 font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">{time}</span> : null}
        </span>
        <span className="flex min-w-0 items-center gap-1.5">
          <span className="min-w-0 flex-1 truncate text-muted-foreground">{preview ?? children}</span>
          {/* Keyed by receipt state: a sent→delivered→read advance pops the
              glyph instead of swapping it; brand/emerald hue is paired with
              the sr-only word below, never the only signal. */}
          {readState ? (
            <span
              key={readState}
              data-slot="message-preview-receipt"
              className="inline-flex shrink-0 s02-check-pop"
            >
              {readState === "read" ? <Checks size={14} weight="light" className="text-brand" aria-label="Read" /> : readState === "delivered" ? <Checks size={14} weight="light" className="text-muted-foreground" aria-label="Delivered" /> : <Check size={14} weight="light" className="text-muted-foreground" aria-label="Sent" />}
            </span>
          ) : null}
          {showUnread ? (
            <Badge
              key={unreadCount}
              variant="default"
              className="h-5 min-w-5 shrink-0 rounded-full bg-brand px-1.5 font-dotmatrix text-[0.65rem] text-brand-foreground s02-check-pop hover:bg-brand"
            >
              {unreadCount}
            </Badge>
          ) : null}
        </span>
      </span>
      <span className="sr-only">{receiptLabel}</span>
    </>
  )
  const classes = cn(
    messagePreviewVariants({ variant, size }),
    // Press feedback only where the row actually acts; a static preview
    // must not hover like a button. Focus/active equivalents ride along.
    interactive
      ? "cursor-pointer active:scale-[0.99] active:bg-accent/80 motion-reduce:active:scale-100"
      : "hover:bg-transparent",
    className,
  )
  if (onSelect) {
    return (
      <button
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        type="button"
        data-slot="message-preview"
        data-read-state={readState}
        data-unread={showUnread || undefined}
        aria-label={[
          sender,
          receiptLabel,
          showUnread ? `${unreadCount} unread` : undefined,
        ].filter(Boolean).join(", ") || undefined}
        onClick={(event) => { onClick?.(event); onSelect() }}
        className={classes}
      >
        {content}
      </button>
    )
  }
  return (
    <div
      data-slot="message-preview"
      data-read-state={readState}
      data-unread={showUnread || undefined}
      onClick={onClick}
      className={classes}
      {...props}
    >
      {content}
    </div>
  )
}

export { MessagePreview }
