export interface EditLastMessageProps {
  /** Current message text (controlled display). */
  message?: string
  defaultMessage?: string
  /** Fired with the trimmed new text on Save. */
  onSave?: (text: string) => void
  onCancel?: () => void
  /** Show the “edited” badge before any save. */
  edited?: boolean
  label?: string
  disabled?: boolean
  className?: string
}
