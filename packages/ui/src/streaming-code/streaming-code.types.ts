import type * as React from "react"

export interface StreamingCodeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Complete code string to reveal chunk by chunk. Changing it replays the reveal. */
  code: string
  /** Language label shown in the header, e.g. `typescript`. */
  language?: string
  /** Milliseconds between reveal ticks. Defaults to `18`. */
  speed?: number
  /** Characters revealed per tick. Defaults to `3`. */
  chunk?: number
  /** Show the language/copy header. Defaults to `true`. */
  showHeader?: boolean
  /** Show the copy button in the header. Requires `showHeader`. Defaults to `true`. */
  showCopy?: boolean
  /** Called after the copy attempt settles. */
  onCopy?: () => void
  /** Called once when the reveal finishes (immediately under reduced motion). */
  onComplete?: () => void
}
