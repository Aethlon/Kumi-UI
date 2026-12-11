import * as React from "react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { quickRepliesVariants, type QuickRepliesVariantProps } from "./quick-replies.variants"
import type { QuickRepliesProps, QuickReplyInput, QuickReplyItem } from "./quick-replies.types"

function normalize(reply: QuickReplyInput): QuickReplyItem {
  return typeof reply === "string" ? { id: reply, label: reply } : reply
}

function QuickReplies({
  replies,
  onSelect,
  label = "Quick replies",
  disabled = false,
  className,
  variant,
  layout,
  size,
  ...props
}: QuickRepliesProps & QuickRepliesVariantProps) {
  const [selectedId, setSelectedId] = React.useState<string | null>(null)

  return (
    <div
      data-slot="quick-replies"
      role="group"
      aria-label={label}
      className={cn(quickRepliesVariants({ variant, layout, size }), "s02-list-in", className)}
      {...props}
    >
      {replies.map((rawReply) => {
        const reply = normalize(rawReply)
        const selected = selectedId === reply.id
        return (
          <Button
            key={reply.id}
            type="button"
            variant="outline"
            size="sm"
            data-reply-id={reply.id}
            data-selected={selected || undefined}
            aria-pressed={selected}
            disabled={disabled || reply.disabled}
            onClick={() => {
              setSelectedId(reply.id)
              onSelect?.(reply)
            }}
            className={cn(
              "min-h-11 shrink-0 rounded-lg transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground active:scale-[0.98] sm:min-h-7",
              selected && "border-brand/60 bg-accent text-foreground"
            )}
          >
            {reply.label}
          </Button>
        )
      })}
    </div>
  )
}

export { QuickReplies }
