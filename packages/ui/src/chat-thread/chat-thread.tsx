import * as React from "react"

import { ChevronDownIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { chatThreadVariants, type ChatThreadVariantProps } from "./chat-thread.variants"
import type { ChatThreadProps } from "./chat-thread.types"

function ChatThread({
  replies,
  replyCount,
  open,
  defaultOpen = true,
  onOpenChange,
  variant,
  className,
  children,
  ...props
}: ChatThreadProps & ChatThreadVariantProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const isOpen = open ?? internalOpen
  const toggleLabel =
    replyCount != null ? `${replyCount} ${replyCount === 1 ? "reply" : "replies"}` : "Replies"

  function toggle() {
    const next = !isOpen
    if (open === undefined) setInternalOpen(next)
    onOpenChange?.(next)
  }

  return (
    <section
      data-slot="chat-thread"
      data-open={isOpen || undefined}
      className={cn(chatThreadVariants({ variant }), className)}
      {...props}
    >
      {children}
      {replies ? (
        <>
          <div className="mt-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-expanded={isOpen}
              onClick={toggle}
              className="text-muted-foreground hover:text-foreground"
            >
              {toggleLabel}
              <ChevronDownIcon
                aria-hidden
                className={cn(
                  "size-4 transition-transform duration-200 ease-[var(--ease-snappy)]",
                  isOpen && "rotate-180",
                )}
              />
            </Button>
          </div>
          {isOpen ? (
            <div
              data-slot="chat-thread-replies"
              className="mt-3 flex min-w-0 flex-col gap-3 border-l border-border/35 pl-4"
            >
              {replies}
            </div>
          ) : null}
        </>
      ) : null}
    </section>
  )
}

export { ChatThread }
