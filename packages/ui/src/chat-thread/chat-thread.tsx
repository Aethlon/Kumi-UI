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
  const repliesId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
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
      data-closed={isOpen ? undefined : true}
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
              aria-controls={repliesId}
              onClick={toggle}
              className="text-muted-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:text-foreground active:scale-[0.98] motion-reduce:transition-none"
            >
              {toggleLabel}
              <ChevronDownIcon
                aria-hidden
                className={cn(
                  "size-4 transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  isOpen && "rotate-180",
                )}
              />
            </Button>
          </div>
          {/* Staged reveal: grid-rows 0fr -> 1fr + opacity, never a snap.
              Closed replies stay mounted but inert and hidden from AT. */}
          <div
            id={repliesId}
            data-slot="chat-thread-replies"
            data-open={isOpen || undefined}
            data-closed={isOpen ? undefined : true}
            aria-hidden={isOpen ? undefined : true}
            {...(isOpen ? {} : { inert: true })}
            className={cn(
              "grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              isOpen
                ? "visible grid-rows-[1fr] opacity-100"
                : "invisible grid-rows-[0fr] opacity-0",
            )}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="mt-3 flex min-w-0 flex-col gap-3 border-l border-border/35 pl-4">
                {replies}
              </div>
            </div>
          </div>
        </>
      ) : null}
    </section>
  )
}

export { ChatThread }
