import type * as React from "react"

export interface EmojiOption {
  value: string
  label: string
  keywords?: string
}

export interface EmojiSelectorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: string
  emojis?: EmojiOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  disabled?: boolean
}
