import * as React from "react"
import { BookmarkIcon as Bookmark, XIcon as X } from "@kumi/icons"

import { useLongPress } from "@kumi/hooks"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { bookmarkedMessagesVariants, type BookmarkedMessagesVariantProps } from "./bookmarked-messages.variants"
import type {
  BookmarkedMessageItem,
  BookmarkedMessagesProps,
} from "./bookmarked-messages.types"

function BookmarkedRow({
  message,
  variant,
  size,
  onJump,
  onUnbookmark,
}: {
  message: BookmarkedMessageItem
  variant?: BookmarkedMessagesVariantProps["variant"]
  size?: BookmarkedMessagesVariantProps["size"]
  onJump?: (message: BookmarkedMessageItem) => void
  onUnbookmark?: (message: BookmarkedMessageItem) => void
}) {
  const [confirming, setConfirming] = React.useState(false)
  // Long-press shortcut: holding the row arms a confirm-remove state on the
  // visible remove button — it never unbookmarks directly. The X button
  // (Tab + Enter) is the visible equivalent; Shift+F10 on the focused row
  // arms the same confirm; Escape disarms it. The click after a committed
  // hold is swallowed so the row does not also jump.
  const { pressing, threshold, handlers } = useLongPress({
    onLongPress: () => setConfirming(true),
    disabled: !onUnbookmark,
  })

  return (
    <li data-slot="bookmarked-message-row" data-confirming={confirming || undefined} className="flex min-w-0 items-stretch gap-1.5">
      <button
        type="button"
        data-slot="bookmarked-message-jump"
        data-pressing={pressing || undefined}
        aria-label={`Jump to bookmarked message: ${message.text}`}
        onClick={() => onJump?.(message)}
        onKeyDown={(event) => {
          handlers.onKeyDown(event)
          if (event.key === "Escape") setConfirming(false)
        }}
        onPointerDown={handlers.onPointerDown}
        onPointerMove={handlers.onPointerMove}
        onPointerUp={handlers.onPointerUp}
        onPointerCancel={handlers.onPointerCancel}
        onPointerLeave={handlers.onPointerLeave}
        onClickCapture={handlers.onClickCapture}
        className={cn(bookmarkedMessagesVariants({ variant, size }), "relative min-w-0 flex-1 overflow-hidden")}
      >
        <Bookmark size={14} weight="fill" aria-hidden className="mt-0.5 shrink-0 text-rx-sky" />
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          {message.author ? (
            <span className="truncate text-xs font-normal text-muted-foreground">{message.author}</span>
          ) : null}
          <span data-slot="bookmarked-message-text" className="line-clamp-2 text-sm font-normal text-foreground">
            {message.text}
          </span>
        </span>
        {confirming ? (
          <span className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wide text-destructive uppercase">
            Confirm remove
          </span>
        ) : message.meta ? (
          <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
            {message.meta}
          </span>
        ) : null}
        {onUnbookmark ? (
          <span
            aria-hidden
            data-slot="bookmarked-message-hold-progress"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand/70"
            style={{
              transform: `scaleX(${pressing ? 1 : 0})`,
              transition: pressing
                ? `transform ${threshold}ms linear`
                : "transform 120ms var(--ease-snappy)",
            }}
          />
        ) : null}
      </button>

      {onUnbookmark ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          data-slot="bookmarked-message-unbookmark"
          aria-label={
            confirming
              ? `Confirm remove bookmark: ${message.text}`
              : `Remove bookmark: ${message.text}`
          }
          onClick={() => onUnbookmark(message)}
          className={cn(
            "min-h-11 shrink-0 self-center text-muted-foreground transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] hover:text-foreground active:scale-[0.98] sm:min-h-7",
            confirming && "bg-destructive/10 text-destructive hover:text-destructive"
          )}
        >
          <X size={14} weight="light" aria-hidden />
        </Button>
      ) : null}
    </li>
  )
}

function BookmarkedMessages({
  messages = [],
  label = "Bookmarked messages",
  emptyLabel = "No bookmarks yet. Bookmark a message to read it later.",
  onJump,
  onUnbookmark,
  variant,
  size,
  className,
  children,
  ...props
}: BookmarkedMessagesProps & BookmarkedMessagesVariantProps) {
  return (
    <div data-slot="bookmarked-messages" className={cn("flex w-full min-w-0 flex-col gap-2", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
          <Bookmark size={14} weight="fill" aria-hidden className="text-rx-sky" />
          {label}
        </p>
        <Badge variant="outline" className="font-dotmatrix text-[0.65rem] tabular-nums">
          {/* Keyed by count: a changed total re-pops so the delta reads. */}
          <span key={messages.length} className="s02-check-pop inline-block">
            {messages.length} BOOKMARKED
          </span>
        </Badge>
      </div>

      {messages.length === 0 ? (
        <p
          data-slot="bookmarked-messages-empty"
          className="rounded-2xl border border-border/35 bg-background/85 px-4 py-6 text-center text-sm font-normal text-muted-foreground"
        >
          {emptyLabel}
        </p>
      ) : (
        <ul className="flex flex-col gap-1.5">
          {messages.map((message) => (
            <BookmarkedRow
              key={message.id}
              message={message}
              variant={variant}
              size={size}
              onJump={onJump}
              onUnbookmark={onUnbookmark}
            />
          ))}
        </ul>
      )}

      {children}
    </div>
  )
}

export { BookmarkedMessages }
