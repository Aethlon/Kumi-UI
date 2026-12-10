import type { ReactNode } from "react"

export interface CompactComposerProps {
  /** Small header label above the field. Defaults to "Message". */
  label?: string
  value?: string
  defaultValue?: string
  placeholder?: string
  disabled?: boolean
  /** Character cap with dotmatrix counter. Defaults to 500. */
  maxLength?: number
  /** Optional node rendered above the textarea, e.g. context chips. */
  attachments?: ReactNode
  onValueChange?: (value: string) => void
  /** Fires with the trimmed message. */
  onSubmit?: (text: string) => void
  className?: string
  id?: string
}
