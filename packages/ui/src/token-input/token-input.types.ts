import type * as React from "react"

export interface TokenInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: string
  tokens?: string[]
  defaultTokens?: string[]
  onTokensChange?: (tokens: string[]) => void
  placeholder?: string
  disabled?: boolean
  /** Hard cap on token count. */
  maxTokens?: number
}
