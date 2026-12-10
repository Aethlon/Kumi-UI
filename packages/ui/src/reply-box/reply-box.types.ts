export interface ReplyBoxProps {
  /** Author of the message being replied to. */
  quotedAuthor: string
  /** Text of the original message shown in the quote block. */
  quotedText: string
  /** Dotmatrix time of the original message, e.g. "08:42". */
  quotedTime?: string
  value?: string
  defaultValue?: string
  placeholder?: string
  disabled?: boolean
  onValueChange?: (value: string) => void
  /** Fires with the trimmed reply text. */
  onSubmit?: (text: string) => void
  /** When set, an icon button removes the quote block. */
  onQuoteRemove?: () => void
  /** When set, a Cancel button is rendered in the action row. */
  onCancel?: () => void
  className?: string
  id?: string
}
