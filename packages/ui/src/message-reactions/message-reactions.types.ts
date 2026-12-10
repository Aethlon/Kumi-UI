import type * as React from "react"

export interface MessageReaction {
  /** Stable reaction id. */
  id: string
  /** Glyph or emoji content rendered inside the chip. */
  emoji: React.ReactNode
  /** Accessible reaction name, e.g. `thumbs up`. */
  label: string
  /** Number of people who reacted. */
  count: number
  /** Whether the current user has reacted. */
  active?: boolean
}

export interface MessageReactionsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onToggle"> {
  /** Reactions to render as toggle chips. */
  reactions: MessageReaction[]
  /**
   * Called with the next active state on click. When provided the component
   * is controlled (the parent owns count/active); when omitted it toggles
   * its own state seeded from `active`.
   */
  onToggle?: (reaction: MessageReaction, nextActive: boolean) => void
  /** Group label for assistive tech. Defaults to `Message reactions`. */
  label?: string
  /** Disable every chip. */
  disabled?: boolean
}
