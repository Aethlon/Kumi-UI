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
      className={cn(quickRepliesVariants({ variant, layout, size }), className)}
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
              "shrink-0 rounded-lg transition-[background-color,color,translate] duration-150 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground",
              selected && "bg-accent text-foreground"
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
