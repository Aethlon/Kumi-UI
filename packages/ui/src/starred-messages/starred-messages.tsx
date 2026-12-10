import { Star, X } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { starredMessagesVariants, type StarredMessagesVariantProps } from "./starred-messages.variants"
import type { StarredMessagesProps } from "./starred-messages.types"

function StarredMessages({
  messages = [],
  label = "Starred messages",
  emptyLabel = "No starred messages yet. Star one to find it here.",
  onJump,
  onUnstar,
  variant,
  size,
  className,
  children,
  ...props
}: StarredMessagesProps & StarredMessagesVariantProps) {
  return (
    <div data-slot="starred-messages" className={cn("flex w-full min-w-0 flex-col gap-2", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
          <Star size={14} weight="fill" aria-hidden className="text-rx-amber" />
          {label}
        </p>
        <Badge variant="outline" className="font-dotmatrix text-[0.65rem] tabular-nums">
          {messages.length} STARRED
        </Badge>
      </div>

      {messages.length === 0 ? (
        <p
          data-slot="starred-messages-empty"
          className="rounded-2xl border border-border/35 bg-background/85 px-4 py-6 text-center text-sm font-normal text-muted-foreground"
        >
          {emptyLabel}
        </p>
      ) : (
        <ul className="flex flex-col gap-1.5">
          {messages.map((message) => (
            <li key={message.id} data-slot="starred-message-row" className="flex min-w-0 items-stretch gap-1.5">
              <button
                type="button"
                data-slot="starred-message-jump"
                aria-label={`Jump to starred message: ${message.text}`}
                onClick={() => onJump?.(message)}
                className={cn(starredMessagesVariants({ variant, size }), "min-w-0 flex-1")}
              >
                <Star size={14} weight="fill" aria-hidden className="mt-0.5 shrink-0 text-rx-amber" />
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  {message.author ? (
                    <span className="truncate text-xs font-normal text-muted-foreground">{message.author}</span>
                  ) : null}
                  <span data-slot="starred-message-text" className="line-clamp-2 text-sm font-normal text-foreground">
                    {message.text}
                  </span>
                </span>
                {message.meta ? (
                  <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    {message.meta}
                  </span>
                ) : null}
              </button>

              {onUnstar ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  data-slot="starred-message-unstar"
                  aria-label={`Unstar message: ${message.text}`}
                  onClick={() => onUnstar(message)}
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

export { StarredMessages }
