import * as React from "react"
import { ArrowDownIcon as ArrowDown } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { messageListVariants, type MessageListVariantProps } from "./message-list.variants"
import type { MessageListProps } from "./message-list.types"

function MessageList({
  stickToBottom = true,
  label = "Messages",
  emptyLabel = "No messages yet",
  variant,
  density,
  className,
  children,
  ...props
}: MessageListProps & MessageListVariantProps) {
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const [pinned, setPinned] = React.useState(true)
  const count = React.Children.count(children)
  const showLatest = stickToBottom && !pinned && count > 0

  const scrollToBottom = React.useCallback(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [])

  React.useEffect(() => {
    if (stickToBottom && pinned) scrollToBottom()
  }, [children, pinned, stickToBottom, scrollToBottom])

  function handleScroll(event: React.UIEvent<HTMLDivElement>) {
    const el = event.currentTarget
    setPinned(el.scrollHeight - el.scrollTop - el.clientHeight <= 48)
  }

  return (
    <div
      data-slot="message-list"
      data-pinned={pinned || undefined}
      data-count={count}
      className={cn(messageListVariants({ variant, density }), className)}
      {...props}
    >
      <div
        ref={scrollRef}
        role="log"
        aria-label={label}
        aria-relevant="additions"
        tabIndex={0}
        onScroll={handleScroll}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:scroll-smooth"
      >
        {count === 0 ? (
          <p className="flex h-full min-h-24 items-center justify-center px-4 text-center text-sm font-normal text-muted-foreground s02-overlay-in">
            {emptyLabel}
          </p>
        ) : (
          <div data-slot="message-list-inner" className="flex min-w-0 flex-col gap-4 py-1">
            {children}
          </div>
        )}
      </div>
      {stickToBottom && count > 0 ? (
        /* Always mounted while the list is non-empty so it can stage in and
           out (fade + 8px settle, faster exit) instead of snapping. While
           hidden it is unfocusable and pointer-transparent; touch gets a
           44px target from min-h-11. */
        <Button
          type="button"
          size="sm"
          variant="secondary"
          inert={!showLatest}
          onClick={() => {
            setPinned(true)
            scrollToBottom()
          }}
          className={cn(
            "absolute right-3 bottom-3 min-h-11 shadow-[var(--shadow-card)] transition-[opacity,translate,background-color,color,transform] active:scale-[0.98] motion-reduce:transition-none sm:min-h-9",
            showLatest
              ? "translate-y-0 opacity-100 duration-200 ease-[var(--ease-smooth)]"
              : "pointer-events-none translate-y-2 opacity-0 duration-[var(--duration-exit)] ease-[var(--ease-exit)]",
          )}
        >
          <ArrowDown data-icon="inline-start" size={14} weight="light" aria-hidden />
          Latest
        </Button>
      ) : null}
    </div>
  )
}

export { MessageList }
