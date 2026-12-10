import type * as React from "react"

export interface FollowUpPromptItem {
  id: string
  label: string
  /** Optional short context shown after the label on wider rows. */
  hint?: string
}

export interface FollowUpPromptsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Suggested next prompts offered after an assistant reply. */
  prompts?: FollowUpPromptItem[]
  /** Visible heading above the chips. Omit for a screen-reader-only label. */
  label?: string
  /** Hide the heading visually while keeping it available to assistive tech. */
  labelVisuallyHidden?: boolean
  /** Chips shown before a "+N more" toggle. Defaults to `4`; `0` shows all. */
  maxVisible?: number
  onSelect?: (prompt: FollowUpPromptItem) => void
  children?: React.ReactNode
}
