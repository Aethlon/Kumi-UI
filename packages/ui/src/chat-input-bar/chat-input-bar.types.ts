import type * as React from "react"

export interface ChatInputBarProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit"> {
  /** Controlled value; omit for uncontrolled use. */
  value?: string
  /** Initial value for uncontrolled use. */
  defaultValue?: string
  /** Fires on every keystroke (controlled sync). */
  onValueChange?: (value: string) => void
  /** Fires with the trimmed text when the user sends. */
  onSubmit?: (value: string) => void
  /** Input placeholder. */
  placeholder?: string
  /** Maximum input length. */
  maxLength?: number
  /** Disables the input, attach button and send button. */
  disabled?: boolean
  /** Disables only the send button (input stays editable). */
  sendDisabled?: boolean
  /** Show the attach button. */
  showAttach?: boolean
  /** Accessible label for the attach button. */
  attachLabel?: string
  /** Attach button handler. */
  onAttach?: () => void
  /** Accessible label for the text input. */
  inputLabel?: string
  /** Accessible label for the send button. */
  sendLabel?: string
}
