import type * as React from "react"

export interface MentionBadgeProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Mention count. When omitted, renders the label text only. */
  count?: number
  /** Visible label when no count/children are given. */
  label?: string
  /** Accessible label override. */
  ariaLabel?: string
  showIcon?: boolean
  children?: React.ReactNode
}
