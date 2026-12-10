import * as React from "react"

import { cn } from "@kumi/utils"

import {
  messageReactionChipVariants,
  messageReactionsVariants,
  type MessageReactionChipVariantProps,
  type MessageReactionsVariantProps,
} from "./message-reactions.variants"
import type { MessageReaction, MessageReactionsProps } from "./message-reactions.types"

function MessageReactions({
  reactions,
  onToggle,
  label = "Message reactions",
  disabled = false,
  className,
  variant,
  size = "md",
  ...props
}: MessageReactionsProps & MessageReactionsVariantProps) {
  const [internalActive, setInternalActive] = React.useState<Set<string>>(
    () => new Set(reactions.filter((reaction) => reaction.active).map((reaction) => reaction.id))
  )
  const [initialActive] = React.useState(
    () => new Set(reactions.filter((reaction) => reaction.active).map((reaction) => reaction.id))
  )

  function display(reaction: MessageReaction): MessageReaction {
    if (onToggle) return reaction
    const active = internalActive.has(reaction.id)
    const delta = Number(active) - Number(initialActive.has(reaction.id))
    return { ...reaction, active, count: Math.max(0, reaction.count + delta) }
  }

  function toggle(reaction: MessageReaction) {
    const current = display(reaction)
    const nextActive = !current.active
    if (!onToggle) {
      setInternalActive((previous) => {
        const next = new Set(previous)
        if (nextActive) next.add(reaction.id)
        else next.delete(reaction.id)
        return next
      })
    }
    onToggle?.(reaction, nextActive)
  }

  const chipSize: MessageReactionChipVariantProps["size"] = size === "sm" ? "sm" : "md"

  return (
    <div
      data-slot="message-reactions"
      role="group"
      aria-label={label}
      className={cn(messageReactionsVariants({ variant, size }), className)}
      {...props}
    >
      {reactions.map((rawReaction) => {
        const reaction = display(rawReaction)
        const active = reaction.active ?? false
        return (
          <button
            key={reaction.id}
            type="button"
            data-reaction-id={reaction.id}
            data-active={active || undefined}
            aria-pressed={active}
            aria-label={`${reaction.label}, ${reaction.count} reaction${reaction.count === 1 ? "" : "s"}${
              active ? ", you reacted" : ""
            }`}
            disabled={disabled}
            onClick={() => toggle(rawReaction)}
            className={cn(messageReactionChipVariants({ active, size: chipSize }))}
          >
            <span
              key={active ? "on" : "off"}
              aria-hidden
              className={cn("leading-none", active && "s02-check-pop")}
            >
              {reaction.emoji}
            </span>
            {/* Keyed by count: a changed number re-pops so the delta is
                never left ambiguous; reduced motion collapses it instantly. */}
            <span
              key={reaction.count}
              data-slot="message-reaction-count"
              className="s02-check-pop font-dotmatrix text-xs tabular-nums"
            >
              {reaction.count}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export { MessageReactions }
