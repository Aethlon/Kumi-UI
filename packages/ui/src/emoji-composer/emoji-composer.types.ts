import type * as React from "react"

export interface EmojiComposerEmoji {
  char: string
  name: string
  keywords?: string[]
}

export interface EmojiComposerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Visible label for the composed draft. */
  label?: string
  /** Controlled draft text; picked emoji are appended here. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  /** Emoji set to offer; defaults to a small curated grid. */
  emojis?: EmojiComposerEmoji[]
  /** Called with the picked emoji. */
  onEmojiSelect?: (emoji: EmojiComposerEmoji) => void
  disabled?: boolean
}
