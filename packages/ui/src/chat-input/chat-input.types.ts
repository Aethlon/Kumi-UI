import type * as React from "react"

import type { Attachment } from "../attachment-tray/attachment-tray"

export interface ChatInputProps {
  /** Controlled message text. When provided, the input is fully controlled. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Fires with the trimmed message on Enter/send. */
  onSubmit?: (value: string) => void
  /** Accessible name for the field. */
  label?: string
  placeholder?: string
  disabled?: boolean
  maxLength?: number
  /** Controlled attachments. Falls back to internal state when omitted. */
  attachments?: Attachment[]
  defaultAttachments?: Attachment[]
  onAttachmentsChange?: (attachments: Attachment[]) => void
  /** Attach button handler. The button renders only when provided. */
  onAttach?: () => void
  /** Mic button handler. The button renders only when provided. */
  onMic?: () => void
  micPressed?: boolean
  onMicPressChange?: (pressed: boolean) => void
  /** Extra controls at the start of the action row. */
  leftActions?: React.ReactNode
  /** Footer hint override; defaults to a ComposerFooterBar. */
  footer?: React.ReactNode
  autoFocus?: boolean
  name?: string
  id?: string
  /** Classes merged onto the root shell. */
  className?: string
}
