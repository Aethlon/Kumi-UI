import type * as React from "react"

export interface UnreadBadgeProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Unread count. Values above `maxCount` render as `99+` by default. */
  count?: number
  maxCount?: number
  /** Render a plain dot instead of a count. */
  dot?: boolean
  /** Accessible label override. */
  label?: string
  children?: React.ReactNode
}
