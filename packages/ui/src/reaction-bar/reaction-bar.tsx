import * as React from "react"

import { cn } from "@kumi/utils"

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../tooltip/tooltip"

interface ReactionBarReaction {
  emoji: string
  count: number
  active?: boolean
  /** Names of the people who reacted, used for the tooltip. */
  by?: string[]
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
  onToggle?: (
    reaction: ReactionBarReaction,
    reactions: ReactionBarReaction[]
  ) => void
  label?: string
  className?: string
}) {
  const [internalReactions, setInternalReactions] = React.useState<
    ReactionBarReaction[]
  >(() => defaultReactions ?? reactionsProp ?? [])
  const [bumped, setBumped] = React.useState<number | null>(null)
  const bumpTimer = React.useRef<number | undefined>(undefined)
  const isControlled =
    reactionsProp !== undefined && onReactionsChange !== undefined
  const reactions = isControlled ? reactionsProp : internalReactions

  React.useEffect(
    () => () => {
      if (bumpTimer.current) window.clearTimeout(bumpTimer.current)
    },
    []
  )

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
      reactionIndex === index ? updated : reaction
    )
    if (!isControlled) setInternalReactions(next)
    onReactionsChange?.(next)
    onToggle?.(updated, next)

    setBumped(index)
    if (bumpTimer.current) window.clearTimeout(bumpTimer.current)
    bumpTimer.current = window.setTimeout(() => setBumped(null), 220)
  }

  return (
    <TooltipProvider delay={300}>
      <div
        data-slot="reaction-bar"
        role="group"
        aria-label={label}
        className={cn("flex flex-wrap items-center gap-1.5", className)}
      >
        {reactions.map((reaction, index) => {
          const active = reaction.active === true
          const reactors = reaction.by?.length
            ? reaction.by.join(", ")
            : `${reaction.count} ${reaction.count === 1 ? "reaction" : "reactions"}`
          const button = (
            <button
              type="button"
              aria-pressed={active}
              aria-label={`${reaction.emoji} reaction, ${reaction.count} ${
                reaction.count === 1 ? "reaction" : "reactions"
              }${active ? ", active" : ""}`}
              onClick={() => toggleReaction(index)}
              className={cn(
                "inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full bg-muted px-3 text-sm font-normal text-muted-foreground outline-none transition-[transform,background-color,color,box-shadow] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 sm:min-h-7 sm:px-2.5",
                active &&
                  "bg-brand/10 text-brand shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--brand)_28%,transparent)] hover:bg-brand/15 hover:text-brand"
              )}
            >
              <span aria-hidden className="leading-none">
                {reaction.emoji}
              </span>
              <span
                aria-hidden
                className={cn(
                  "font-dotmatrix text-xs tabular-nums transition-transform duration-200 ease-[var(--ease-spring)]",
                  bumped === index && "scale-125"
                )}
              >
                {reaction.count}
              </span>
            </button>
          )

          return (
            <Tooltip key={`${reaction.emoji}-${index}`}>
              <TooltipTrigger render={button} />
              <TooltipContent side="top">{reactors}</TooltipContent>
            </Tooltip>
          )
        })}
      </div>
    </TooltipProvider>
  )
}

export { ReactionBar }
export type { ReactionBarReaction }
