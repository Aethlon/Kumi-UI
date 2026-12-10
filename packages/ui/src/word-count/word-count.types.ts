import type * as React from "react"

export interface WordCountProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "onChange"> {
  /** Text to measure. */
  value: string
  maxWords?: number
  maxCharacters?: number
  showWords?: boolean
  showCharacters?: boolean
  showReadTime?: boolean
  /** Reading speed for the estimate; default 200 words per minute. */
  wordsPerMinute?: number
}
