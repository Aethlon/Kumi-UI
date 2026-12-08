import * as React from "react"

import { cn } from "@/lib/utils"

interface ReactionBarReaction {
  emoji: string
  count: number
  active?: boolean
}

function ReactionBar({
  reactions: reactionsProp,
  defaultReactions,
  onReactionsChange,
  onToggle,
  label = "Message reactions",
  className,
}: {
  reactions?: ReactionBarReaction[]
  defaultReactions?: ReactionBarReaction[]
  onReactionsChange?: (reactions: ReactionBarReaction[]) => void
  onToggle?: (reaction: ReactionBarReaction, reactions: ReactionBarReaction[]) => void
  label?: string
  className?: string
}) {
  const [internalReactions, setInternalReactions] = React.useState<ReactionBarReaction[]>(
    () => defaultReactions ?? reactionsProp ?? [],
  )
  const isControlled = reactionsProp !== undefined && onReactionsChange !== undefined
  const reactions = isControlled ? reactionsProp : internalReactions

  function toggleReaction(index: number) {
    const current = reactions[index]
    if (!current) return
    const active = !current.active
    const updated: ReactionBarReaction = {
      ...current,
      active,
      count: Math.max(0, current.count + (active ? 1 : -1)),
    }
    const next = reactions.map((reaction, reactionIndex) =>
      reactionIndex === index ? updated : reaction,
    )
    if (!isControlled) setInternalReactions(next)
    onReactionsChange?.(next)
    onToggle?.(updated, next)
  }

  return (
    <div
      data-slot="reaction-bar"
      role="group"
      aria-label={label}
      className={cn("flex flex-wrap items-center gap-1.5", className)}
    >
      {reactions.map((reaction, index) => {
        const active = reaction.active === true
        return (
          <button
            key={`${reaction.emoji}-${index}`}
            type="button"
            aria-pressed={active}
            aria-label={`${reaction.emoji} reaction, ${reaction.count} ${
              reaction.count === 1 ? "reaction" : "reactions"
            }${active ? ", active" : ""}`}
            onClick={() => toggleReaction(index)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-sm font-normal text-muted-foreground outline-none transition-[transform,background-color,color,box-shadow] duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-90",
              active && "bg-brand/10 text-brand ring-1 ring-brand/30 hover:text-brand",
            )}
          >
            <span aria-hidden className="leading-none">
              {reaction.emoji}
            </span>
            <span className="font-dotmatrix text-xs tabular-nums">
              {reaction.count}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export { ReactionBar }
export type { ReactionBarReaction }
