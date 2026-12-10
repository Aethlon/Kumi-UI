import type * as React from "react"

export interface HighlightMark {
  /** Stable value emitted on selection ("" clears via the clear button). */
  value: string
  label: string
  /** Semantic-token classes for the swatch and the marked text. */
  className: string
}

export interface HighlightPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: string
  marks?: HighlightMark[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Demo sentence the mark is applied to. */
  text?: string
  /** Substring of `text` wrapped in a `<mark>` when a mark is selected. */
  highlightText?: string
  disabled?: boolean
}
