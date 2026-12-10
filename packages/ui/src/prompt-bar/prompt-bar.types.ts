import type * as React from "react"

export interface PromptBarProps {
  /** Controlled prompt text. When provided, the bar is fully controlled. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Fires with the trimmed prompt on Enter/send. Empty prompts never submit. */
  onSubmit?: (value: string) => void
  placeholder?: string
  /** While true, send becomes stop and submit is blocked. */
  streaming?: boolean
  onStop?: () => void
  disabled?: boolean
  maxLength?: number
  /** Attachment chips/tray rendered above the field (e.g. AttachmentTray). */
  attachments?: React.ReactNode
  /** Controls at the start of the action row (mode pickers, attach, …). */
  leftActions?: React.ReactNode
  /** Controls just before the send/stop button. */
  rightActions?: React.ReactNode
  /** Footer line; defaults to the PromptComposer keyboard hints. */
  footer?: React.ReactNode
  className?: string
}
