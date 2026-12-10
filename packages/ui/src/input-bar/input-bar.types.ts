import type * as React from "react"

export interface InputBarProps {
  /** Controlled text. When provided, the bar is fully controlled. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Fires with the trimmed text on form submit (Enter or the send button). */
  onSubmit?: (value: string) => void
  /** Accessible name for the input. */
  label?: string
  placeholder?: string
  disabled?: boolean
  name?: string
  id?: string
  /** Native input type passthrough. */
  type?: "text" | "search" | "email" | "url" | "tel"
  /** Leading slot (icon/button). The `search` variant defaults to a search icon. */
  leading?: React.ReactNode
  /** Trailing slot rendered before the optional send button. */
  trailing?: React.ReactNode
  /** Render the trailing SendButton. Defaults to whether `onSubmit` is set. */
  showSubmit?: boolean
  autoFocus?: boolean
  /** Classes merged onto the form root. */
  className?: string
}
