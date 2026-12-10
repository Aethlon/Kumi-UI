import type * as React from "react"

export interface MessageInputProps {
  /** Controlled message text. When provided, the input is fully controlled. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Fires with the trimmed message on submit (Enter or send button). */
  onSubmit?: (value: string) => void
  /** Accessible name for the input. */
  label?: string
  placeholder?: string
  disabled?: boolean
  maxLength?: number
  /** Leading icon actions (emoji, attach, …) rendered before the field. */
  leadingActions?: React.ReactNode
  /** Trailing slot rendered before the send button. */
  trailingActions?: React.ReactNode
  /** Render the send button. Defaults to true. */
  showSend?: boolean
  autoFocus?: boolean
  name?: string
  id?: string
  /** Classes merged onto the form root. */
  className?: string
}
