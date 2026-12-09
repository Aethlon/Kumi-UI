import type * as React from "react"

import type { StreamingCursor } from "../streaming-text/streaming-text"

export interface GeneratedTextCardProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  "onCopy"
> {
  /** Single generated result. Ignored when `texts` is non-empty. */
  text?: string
  /**
   * Cycle of generated results. Regenerate steps to the next entry and
   * wraps back to the first after the last one.
   */
  texts?: readonly string[]
  /** Header label. Defaults to `"Generated text"`. */
  title?: string
  /** Header badge label. Defaults to `"AI"`. */
  badgeLabel?: string
  /** Hide the header badge. Defaults to `false`. */
  hideBadge?: boolean
  /** Milliseconds between StreamingText ticks. Defaults to StreamingText's `18`. */
  speed?: number
  /** Characters revealed per StreamingText tick. Defaults to StreamingText's `2`. */
  chunk?: number
  /** Delay before the first character, in milliseconds. */
  startDelay?: number
  /** Trailing caret shown while streaming. Defaults to `"bar"`. */
  cursor?: StreamingCursor
  /**
   * Token count shown in the footer meta. When omitted, an estimate of
   * `ceil(text length / 4)` is derived from the current text.
   */
  tokenCount?: number
  /** Copy button label. Defaults to `"Copy"`. */
  copyLabel?: string
  /** Copy button label after a successful copy. Defaults to `"Copied"`. */
  copiedLabel?: string
  /** Regenerate button label. Defaults to `"Regenerate"`. */
  regenerateLabel?: string
  /** Placeholder shown when there is no text to stream. */
  emptyLabel?: string
  /** Disables the copy and regenerate actions. */
  disabled?: boolean
  /** Fired with the copied text after the clipboard write is attempted. */
  onCopy?: (text: string) => void
  /** Fired with the new cycle index and text when Regenerate is pressed. */
  onRegenerate?: (index: number, text: string) => void
  /** Fired once when the current stream finishes revealing. */
  onComplete?: () => void
  /** Continuously loop the streaming text cycle. */
  loop?: boolean
  /** Pause in milliseconds before looping. */
  loopDelayMs?: number
}
