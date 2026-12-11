import * as React from "react"
import { StarIcon as Star, XIcon as X } from "@kumi/icons"

import { useLongPress } from "@kumi/hooks"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { starredMessagesVariants, type StarredMessagesVariantProps } from "./starred-messages.variants"
import type { StarredMessageItem, StarredMessagesProps } from "./starred-messages.types"

function StarredRow({
  message,
  variant,
  size,
  onJump,
  onUnstar,
}: {
  message: StarredMessageItem
  variant?: StarredMessagesVariantProps["variant"]
  size?: StarredMessagesVariantProps["size"]
  onJump?: (message: StarredMessageItem) => void
  onUnstar?: (message: StarredMessageItem) => void
}) {
  const [confirming, setConfirming] = React.useState(false)
  // Long-press shortcut: holding the row arms a confirm-unstar state on the
  // visible remove button — it never unstars directly. The X button
  // (Tab + Enter) is the visible equivalent; Shift+F10 on the focused row
  // arms the same confirm; Escape disarms it. The click after a committed
  // hold is swallowed so the row does not also jump.
  const { pressing, threshold, handlers } = useLongPress({
    onLongPress: () => setConfirming(true),
    disabled: !onUnstar,
  })

  return (
    <li data-slot="starred-message-row" data-confirming={confirming || undefined} className="flex min-w-0 items-stretch gap-1.5">
      <button
        type="button"
        data-slot="starred-message-jump"
        data-pressing={pressing || undefined}
        aria-label={`Jump to starred message: ${message.text}`}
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
        className={cn(starredMessagesVariants({ variant, size }), "relative min-w-0 flex-1 overflow-hidden")}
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
        {confirming ? (
          <span className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wide text-destructive uppercase">
            Confirm unstar
          </span>
        ) : message.meta ? (
          <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
            {message.meta}
          </span>
        ) : null}
        {onUnstar ? (
          <span
            aria-hidden
            data-slot="starred-message-hold-progress"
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

      {onUnstar ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          data-slot="starred-message-unstar"
          aria-label={
            confirming
              ? `Confirm unstar message: ${message.text}`
              : `Unstar message: ${message.text}`
          }
          onClick={() => onUnstar(message)}
          className={cn(
            "min-h-11 min-w-11 shrink-0 touch-manipulation self-center text-muted-foreground transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] hover:text-foreground active:scale-[0.98] motion-reduce:transition-none sm:min-h-7 sm:min-w-7",
            confirming && "bg-destructive/10 text-destructive hover:text-destructive"
          )}
        >
          <X size={14} weight="light" aria-hidden />
        </Button>
      ) : null}
    </li>
  )
}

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
          {/* Keyed by count: a changed total re-pops so the delta reads. */}
          <span key={messages.length} className="s02-check-pop inline-block">
            {messages.length} STARRED
          </span>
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
            <StarredRow
              key={message.id}
              message={message}
              variant={variant}
              size={size}
              onJump={onJump}
              onUnstar={onUnstar}
            />
          ))}
        </ul>
      )}

      {children}
    </div>
  )
}

export { StarredMessages }
