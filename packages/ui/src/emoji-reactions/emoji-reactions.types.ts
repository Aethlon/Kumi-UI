import type * as React from "react"

export interface EmojiReaction {
  /** Stable id, usually the emoji itself or a slug. */
  id: string
  /** Emoji character rendered in the chip and picker. */
  emoji: string
  /** Accessible reaction name, e.g. `thumbs up`. */
  label: string
  /** Number of people who reacted. */
  count: number
  /** Whether the current user has reacted. */
  active?: boolean
}

export interface EmojiReactionsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  /** Controlled reactions. When omitted, internal state seeded from `defaultReactions` is used. */
  reactions?: EmojiReaction[]
  /** Initial reactions for uncontrolled use. */
  defaultReactions?: EmojiReaction[]
  /** Called with the next reactions array after every toggle or add. */
  onChange?: (reactions: EmojiReaction[]) => void
  /** Emoji offered in the picker. Defaults to a small starter set. */
  emojis?: string[]
  /** Group label for assistive tech. Defaults to `Message reactions`. */
  label?: string
  /** Disable chips and the add button. */
  disabled?: boolean
}
