import { PushPinIcon as PushPin, PushPinSlashIcon as PushPinSlash } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { pinnedMessagesVariants, type PinnedMessagesVariantProps } from "./pinned-messages.variants"
import type { PinnedMessagesProps } from "./pinned-messages.types"

function PinnedMessages({
  messages = [],
  label = "Pinned messages",
  emptyLabel = "Nothing pinned yet. Pin a message to keep it here.",
  onJump,
  onUnpin,
  variant,
  size,
  className,
  children,
  ...props
}: PinnedMessagesProps & PinnedMessagesVariantProps) {
  return (
    <div
      data-slot="pinned-messages"
      data-count={messages.length}
      className={cn("flex w-full min-w-0 flex-col gap-2", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
          <PushPin size={14} weight="light" aria-hidden className="text-brand" />
          {label}
        </p>
        <Badge
          key={messages.length}
          variant="outline"
          className="font-dotmatrix text-[0.65rem] tabular-nums animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
        >
          {messages.length} PINNED
        </Badge>
      </div>

      {messages.length === 0 ? (
        <p
          data-slot="pinned-messages-empty"
          className="rounded-2xl border border-border/35 bg-background/85 px-4 py-6 text-center text-sm font-normal text-muted-foreground"
        >
          {emptyLabel}
        </p>
      ) : (
        <ul className="s02-list-in flex flex-col gap-1.5">
          {messages.map((message) => (
            <li key={message.id} data-slot="pinned-message-row" className="flex min-w-0 items-stretch gap-1.5">
              <button
                type="button"
                data-slot="pinned-message-jump"
                aria-label={`Jump to pinned message: ${message.text}`}
                onClick={() => onJump?.(message)}
                className={cn(pinnedMessagesVariants({ variant, size }), "min-w-0 flex-1")}
              >
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  {message.author ? (
                    <span className="truncate text-xs font-normal text-muted-foreground">{message.author}</span>
                  ) : null}
                  <span data-slot="pinned-message-text" className="line-clamp-2 text-sm font-normal text-foreground">
                    {message.text}
                  </span>
                </span>
                {message.meta ? (
                  <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    {message.meta}
                  </span>
                ) : null}
              </button>

              {onUnpin ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  data-slot="pinned-message-unpin"
                  aria-label={`Unpin message: ${message.text}`}
                  onClick={() => onUnpin(message)}
                  className="min-h-11 shrink-0 self-center text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] hover:text-foreground sm:min-h-7"
                >
                  <PushPinSlash size={14} weight="light" aria-hidden />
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

export { PinnedMessages }
