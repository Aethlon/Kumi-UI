import type * as React from "react"

export interface MessageSkeletonProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Number of text lines in the placeholder bubble. Defaults to `2`. */
  lines?: number
  /** Show the avatar block. Defaults to `true`. */
  showAvatar?: boolean
  /** Show the meta line under the bubble. Defaults to `true`. */
  showMeta?: boolean
}
