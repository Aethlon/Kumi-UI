export interface EmailComposerPayload {
  to: string
  subject: string
  body: string
}

export interface EmailComposerProps {
  defaultTo?: string
  defaultSubject?: string
  defaultBody?: string
  placeholder?: string
  disabled?: boolean
  /** Fires on Send with trimmed to/subject/body. */
  onSubmit?: (payload: EmailComposerPayload) => void
  /** Fires on Save draft with the current fields. */
  onSaveDraft?: (payload: EmailComposerPayload) => void
  /** Fires on Discard, after fields are cleared. */
  onDiscard?: () => void
  className?: string
  id?: string
}
