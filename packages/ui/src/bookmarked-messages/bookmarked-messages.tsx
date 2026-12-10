import { Bookmark, X } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { bookmarkedMessagesVariants, type BookmarkedMessagesVariantProps } from "./bookmarked-messages.variants"
import type { BookmarkedMessagesProps } from "./bookmarked-messages.types"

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
          {messages.length} BOOKMARKED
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
            <li key={message.id} data-slot="bookmarked-message-row" className="flex min-w-0 items-stretch gap-1.5">
              <button
                type="button"
                data-slot="bookmarked-message-jump"
                aria-label={`Jump to bookmarked message: ${message.text}`}
                onClick={() => onJump?.(message)}
                className={cn(bookmarkedMessagesVariants({ variant, size }), "min-w-0 flex-1")}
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
                {message.meta ? (
                  <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    {message.meta}
                  </span>
                ) : null}
              </button>

              {onUnbookmark ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  data-slot="bookmarked-message-unbookmark"
                  aria-label={`Remove bookmark: ${message.text}`}
                  onClick={() => onUnbookmark(message)}
                  className="min-h-11 shrink-0 self-center text-muted-foreground hover:text-foreground sm:min-h-7"
                >
                  <X size={14} weight="light" aria-hidden />
                </Button>
              ) : null}
            </li>
          ))}
        </ul>
      )}

      {children}
    </div>
  )
}

export { BookmarkedMessages }
