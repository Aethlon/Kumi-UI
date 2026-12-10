import type * as React from "react"

export type StreamingCursorShape = "bar" | "block" | "underline" | "dot"

export interface StreamingCursorProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Animate the caret (breathe or blink). Defaults to `true`. */
  active?: boolean
  /** Accessible name. When set, the caret is exposed as an image with this label. */
  label?: string
}
